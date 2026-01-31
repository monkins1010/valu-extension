import { i18n } from "src/utils/i18n"
import { pinia } from "src/utils/pinia"
import { appRouter } from "src/utils/router"
import { createApp } from "vue"
import App from "./app.vue"
import { cspSafeHeadPlugin } from "src/utils/cspSafeHead"
import ui from "@nuxt/ui/vue-plugin"
import "./index.css"

// Check for pending requests from storage and redirect
appRouter.beforeEach(async (to, from, next) => {
  // Only check on initial navigation to root or action-popup
  if (to.path === "/" || to.path === "/action-popup") {
    try {
      const result = await chrome.storage.local.get("pendingRequest")
      if (result.pendingRequest) {
        console.log("Found pending request:", result.pendingRequest)
        // Build query from pending request
        const query: Record<string, string> = {}
        for (const [key, value] of Object.entries(result.pendingRequest)) {
          if (key !== "timestamp") {
            query[key] = String(value)
          }
        }
        return next({ path: "/action-popup/request", query })
      }
    } catch (err) {
      console.error("Error checking pending request:", err)
    }
  }
  next()
})

appRouter.addRoute({
  path: "/",
  redirect: "/action-popup",
})

// router.beforeEach((to, from, next) => {
//   if (to.path === '/') {
//     return next('/action-popup')
//   }

//   next()
// })

const app = createApp(App).use(i18n).use(cspSafeHeadPlugin).use(ui).use(pinia).use(appRouter)

app.mount("#app")

export default app

self.onerror = function (message, source, lineno, colno, error) {
  console.info("Error: " + message)
  console.info("Source: " + source)
  console.info("Line: " + lineno)
  console.info("Column: " + colno)
  console.info("Error object: " + error)
}
