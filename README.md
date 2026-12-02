# Naija AI Translator — Vercel edition
Non-commercial educational demonstration. The quantized NLLB-200-Distilled-600M runs locally in the visitor's browser through Transformers.js 3.8.1 and ONNX Runtime (WASM). No API key, Python installation, Node installation, or inference server required. First use needs a substantial model download from Hugging Face and the JS library from jsDelivr; browser caching may help repeat visits. Use current Chrome on a laptop, preferably on Wi-Fi. Low-memory devices may fail.

## Deploy
1. Extract ZIP. At https://github.com/new create a repository (e.g. naija-ai-translator) without initializing files. Choose public or private.
2. On the empty repository page choose uploading an existing file, drag all five files from the extracted folder into the upload area (not the enclosing folder), and commit changes.
3. At https://vercel.com/new sign in via GitHub and import your repository. Set Framework Preset to Other, leave root directory at the repository root, use the supplied vercel.json (no build/install command, output directory .). Click Deploy.
4. Open the production URL in Chrome, choose source/target, enter a sentence and click Translate. The first run downloads model files; subsequent runs can reuse browser cache. Share the production URL after verifying translations.

Test English→Hausa (Good morning), Hausa→English (Na gode sosai), Hausa→Yorùbá (Na gode), Yorùbá→Igbo (Ẹ ṣé), and empty input. Actual output may vary; no translations are hard-coded. The app displays inference timing only, not initial model loading. It supports short text up to 500 characters and manual selection. This browser demo differs from the project's original Python/FastAPI architecture, and has no register-control selector or automatic language identification. Model license CC BY-NC 4.0. Full browser inference has not been tested in the authoring environment; validate before presenting.
