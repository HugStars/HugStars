import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './use/performance.js'

const app = createApp(App)

app.use(router)
app.mount('body')
