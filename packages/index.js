// 按需加载
export * from './components/index'

// 全局注册
import components from "./components.js";

export const install = function (app) {
    if(install.installed) return
    components.forEach(com => app.use(com))
}

export default install