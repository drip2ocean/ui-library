import { componentInstall } from '@ui-library/utils/install'
import Button from './src/index.vue'

// 按需加载的方式
export const AButton = componentInstall(Button)
export default AButton
