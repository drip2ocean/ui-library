// 注册函数,实际上给每个组件增加install属性
export const componentInstall = com => {
    // vue3产生了修改
    com.install = (app) => app.component(com.name, com)
    return com
}