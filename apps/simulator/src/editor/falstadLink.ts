import { prepareFalstadImport } from "./circuitImport"

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$"
const maxCircuitLength = 5_000_000

/** Decode the URI form of LZ-String used in Falstad's Export as Link. */
function decodeCompressedCircuit(encoded: string) {
  if (!encoded.length || encoded.length > 2_000_000)
    throw new Error("Falstad circuit link is empty or too large")
  const input = Uint8Array.from(encoded.replaceAll(" ", "+"), (character) => {
    const value = alphabet.indexOf(character)
    if (value < 0 || value >= 64) throw new Error("Invalid compressed Falstad circuit link")
    return value
  })
  let cursor = 0
  function read(count: number) {
    if (cursor + count > input.length * 6)
      throw new Error("Incomplete compressed Falstad circuit link")
    let result = 0
    for (let bit = 0; bit < count; bit++, cursor++) {
      const symbol = input[Math.floor(cursor / 6)]
      result |= ((symbol >> (5 - cursor % 6)) & 1) << bit
    }
    return result
  }
  const start = read(2)
  if (start === 2) return ""
  if (start > 1) throw new Error("Invalid compressed Falstad circuit link")
  let previous = String.fromCharCode(read(start === 0 ? 8 : 16))
  const dictionary = ["", "", "", previous]
  const output = [previous]
  let length = previous.length
  let width = 3
  let remaining = 4
  function reserveEntry() {
    if (--remaining === 0) {
      remaining = 2 ** width
      width++
    }
  }
  while (true) {
    let code = read(width)
    if (code === 2) return output.join("")
    if (code < 2) {
      code = dictionary.push(String.fromCharCode(read(code === 0 ? 8 : 16))) - 1
      reserveEntry()
    }
    const part = dictionary[code] ?? (code === dictionary.length ? previous + previous[0] : "")
    if (!part) throw new Error("Invalid compressed Falstad circuit link")
    length += part.length
    if (length > maxCircuitLength) throw new Error("Falstad circuit link is too large")
    output.push(part)
    dictionary.push(previous + part[0])
    reserveEntry()
    previous = part
  }
}

export function readFalstadCircuitLink(url: URL) {
  const text = url.searchParams.get("cct")
  const compressed = url.searchParams.get("ctz")
  const circuit = text ?? (compressed === null ? null : decodeCompressedCircuit(compressed))
  if (circuit === null) return null
  return prepareFalstadImport(circuit, { id: crypto.randomUUID() })
}
