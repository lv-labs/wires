import { core } from "./core"

export function simulationWorkerFactory() {
  return core.browserTransport.factory({
    url: new URL(
      `${import.meta.env.BASE_URL}engine/revision-worker.js`,
      location.href
    ),
  })
}
