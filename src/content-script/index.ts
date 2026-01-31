// This import css file is used to style the iframe that is injected into the page
import "./index.css"
import { name } from "~/package.json"

// Content script iframe disabled for Valu Wallet
// The wallet only appears when user clicks the extension icon
// Uncomment below to re-enable content script UI on all pages

/*
const src = chrome.runtime.getURL("src/ui/content-script-iframe/index.html")

const iframe = new DOMParser().parseFromString(
  `<iframe class="crx-iframe ${name}" src="${src}" title="${name}"></iframe>`,
  "text/html",
).body.firstElementChild

if (iframe) {
  document.body?.append(iframe)
}
*/

self.onerror = function (message, source, lineno, colno, error) {
  console.info("Error: " + message)
  console.info("Source: " + source)
  console.info("Line: " + lineno)
  console.info("Column: " + colno)
  console.info("Error object: " + error)
}

console.info("Valu Wallet content script loaded")
