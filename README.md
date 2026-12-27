# My translator

A phone app that translates live between Korean, Tagalog, English, Malayalam and Hindi, by text, microphone or photo.

It is a static site: serve this folder over HTTPS (GitHub Pages works). Each user adds their own Claude API key in Settings; the key and the history stay in that browser. Never put a key in these files.

`claude.js` is the official `@anthropic-ai/sdk` 1.25.0, bundled for the browser. To rebuild it:

    npm i @anthropic-ai/sdk esbuild
    echo 'import A from "@anthropic-ai/sdk"; globalThis.Anthropic=A' > entry.js
    npx esbuild entry.js --bundle --minify --format=iife --platform=browser --outfile=claude.js
