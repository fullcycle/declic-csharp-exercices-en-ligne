import { dotnet } from './_framework/dotnet.js';
let currentId = null;
try {
  const runtime = await dotnet.withDiagnosticTracing(false).create();
  runtime.setModuleImports('declic', { stage: phase => postMessage({ type: 'stage', id: currentId, phase }) });
  const config = runtime.getConfig();
  const assembly = await runtime.getAssemblyExports(config.mainAssemblyName);
  onmessage = async event => {
    const { id, payload } = event.data;
    currentId = id;
    try { const result = JSON.parse(await assembly.BrowserRunner.Execute(JSON.stringify(payload))); postMessage({ type: 'result', id, result }); }
    catch (error) { postMessage({ type: 'result', id, result: { compiled: false, success: false, error: String(error?.message || error) } }); }
  };
  postMessage({ type: 'ready', engine: '.NET 10 / Mono WebAssembly / Roslyn' });
} catch (error) { postMessage({ type: 'fatal', error: String(error?.stack || error) }); }
