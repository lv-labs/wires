import { core } from "./core"
import type { CircuitDocument } from "./core"

type FalstadImport = ReturnType<typeof core.falstad.importText>
type FalstadOptions = Parameters<typeof core.falstad.importText>[1]
export type ImportDiagnostic = FalstadImport["diagnostics"][number]

export const circuitEditingOptions = {
  wireSections: true,
  componentReferences: false,
}

export function prepareFalstadImport(
  text: string,
  options?: FalstadOptions
): FalstadImport {
  const result = core.falstad.importText(text, options)
  if (!result.document || options?.definitionsOnly) return result
  try {
    const prepared = core.editing.create(
      result.document,
      () => {},
      circuitEditingOptions
    ).document
    if (
      prepared.electrical.components.some(
        ({ kind }) => !core.catalog.graphic(kind)
      )
    )
      core.adapter.compile(prepared)
    return result
  } catch (cause) {
    return {
      document: null,
      diagnostics: [
        ...result.diagnostics,
        {
          severity: "error",
          line: 0,
          code: "CIRCUIT_PREFLIGHT",
          message: cause instanceof Error ? cause.message : String(cause),
        },
      ],
    }
  }
}

export function importDiagnosticText({ line, message }: ImportDiagnostic) {
  return line ? `Line ${line}: ${message}` : message
}

export function commitFalstadImport(
  result: FalstadImport,
  open: (document: CircuitDocument) => void
) {
  if (!result.document) {
    const errors = result.diagnostics.filter(
      ({ severity }) => severity === "error"
    )
    throw new Error(
      errors.map(importDiagnosticText).join("\n") ||
        "Could not import the Falstad circuit"
    )
  }
  open(result.document)
}
