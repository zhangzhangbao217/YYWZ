//1.创建pinia实列
//2.使用pinia插件

import { createPinia } from 'pinia'
import presist from 'pinia-plugin-persistedstate'

const pinia = createPinia()
pinia.use(presist)

export default pinia
// import { useUserStore } from './module/user'
// export { useUserStore }
export * from './module/user'
export * from './module/consult'
