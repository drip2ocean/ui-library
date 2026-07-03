import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import ui from '../../packages'

const app = createApp(App)

app.use(ui).mount('#app')
