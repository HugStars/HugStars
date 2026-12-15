import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { initSystemTheme } from './use/theme'
import './use/performance.js'
import 'wash-ui/tokens.css'

initSystemTheme()

const app = createApp(App)

app.use(router)
app.mount('body')
