const runtime = new URL('./0.57.1-dev.ca8bd2d/', import.meta.url);

function useEnglish() {
  // The engine follows navigator.languages on first run and when its settings
  // are reset or unavailable. These overrides apply only to the editor page.
  Object.defineProperties(navigator, {
    language: { value: 'en' },
    languages: { value: Object.freeze(['en']) },
  });

  // An explicit language in the engine's settings takes precedence.
  const key = 'tracedraw.settings';
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return;
    const settings = JSON.parse(saved);
    if (
      settings &&
      typeof settings === 'object' &&
      !Array.isArray(settings) &&
      settings.language !== 'en'
    ) {
      settings.language = 'en';
      localStorage.setItem(key, JSON.stringify(settings));
    }
  } catch {
    // The engine can still start when storage is unavailable or unreadable.
  }
}

function useUpstreamAssets() {
  // Keep the page's stylesheet and icon on the current origin. The engine
  // resolves optional font downloads and help links relative to the page.
  for (const link of document.head.querySelectorAll('link[href]')) {
    link.href = link.href;
  }
  const base = document.createElement('base');
  base.href = 'https://tracedraw.github.io/tracedraw/';
  document.head.append(base);
}

async function start() {
  try {
    useEnglish();
    const [{ default: init }, response] = await Promise.all([
      import(new URL('tracedraw.js', runtime).href),
      fetch(new URL('tracedraw_bg.wasm.gz', runtime)),
    ]);
    if (!response.ok || !response.body) {
      throw new Error(
        `Could not download the editor (HTTP ${response.status})`
      );
    }

    // Keep the static asset within Cloudflare's per-file size limit and stream
    // the decompressed bytes directly into WebAssembly's streaming compiler.
    const wasm = response.body.pipeThrough(new DecompressionStream('gzip'));
    useUpstreamAssets();
    await init({
      module_or_path: new Response(wasm, {
        headers: { 'Content-Type': 'application/wasm' },
      }),
    });
  } catch (error) {
    console.error(error);
    document.getElementById('loading-status').hidden = true;
    document.getElementById('loading-error').hidden = false;
  }
}

start();
