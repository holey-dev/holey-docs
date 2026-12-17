// Runs in a web worker: loads .NET once, then compiles and runs what it is sent.
import { dotnet } from './_framework/dotnet.js'

const ready = (async () => {
  const { getAssemblyExports, getConfig } = await dotnet.create()
  const exports = await getAssemblyExports(getConfig().mainAssemblyName)
  return exports.Playground
})()

ready.then(
  () => postMessage({ type: 'ready' }),
  (error) => postMessage({ type: 'failed', message: String(error) }),
)

onmessage = async ({ data }) => {
  try {
    const playground = await ready
    postMessage({ type: 'result', id: data.id, result: JSON.parse(await playground.Run(data.code, data.isRelease)) })
  } catch (error) {
    postMessage({ type: 'result', id: data.id, result: { holes: [], errors: [], isBuilt: false, output: '', events: [], failure: String(error) } })
  }
}
