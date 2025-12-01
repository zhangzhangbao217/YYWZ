import { createApp } from 'vue'

import App from './App.vue'
import pinia from './stores'
import router from './router'

//在main.ts前引入vant样式 ，后面需要去覆盖vant样式
import 'vant/lib/index.css'
import './styles/main.scss'

import 'virtual:svg-icons-register'

const app = createApp(App)

app.use(pinia)
app.use(router)

app.mount('#app')

console.log(import.meta.env.VITE_APP_CALLBACK)
