import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import ui from '../../packages'
import '@ui-library/components/button/src/style'

const app = createApp(App)

app.use(ui).mount('#app')
