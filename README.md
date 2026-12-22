# Screen2AI

A Chrome side-panel extension that removes the "copy, paste, upload" loop: press a hotkey, the current page is captured as a screenshot, and you ask an AI model about it without leaving the tab.

Write-up with screenshots and the Chrome Web Store listing: [esteban-rojas.tech/articles/screen2ai](https://esteban-rojas.tech/articles/screen2ai)

## Features

- **Hotkey capture:** `Ctrl+Shift+S` (`Cmd+Shift+S` on Mac) screenshots the visible tab and attaches it to your prompt.
- **Side panel chat:** ask about the screenshot in Chrome's side panel; answers render as Markdown.
- **Bring your own key:** add your own OpenAI API key and pick the model. Gemini support via the Google GenAI SDK.
- **Privacy-first:** keys are stored in `chrome.storage.local` and only leave the device to call the model you chose; screenshots stay in memory until you submit.

## Stack

React 19, TypeScript, Vite, Tailwind CSS, Headless UI, Framer Motion, Chrome Extensions API (Manifest V3: side panel, commands, service worker), OpenAI and Gemini APIs.

## Run it locally

```bash
cd screen2ai
npm install
npm run build        # outputs the extension to screen2ai/build
```

Then open `chrome://extensions`, turn on **Developer mode**, click **Load unpacked** and select `screen2ai/build`.

For live rebuilds while developing: `npm run watch`.
