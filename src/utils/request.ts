import router from '@/router'
import axios, { AxiosError, Method } from 'axios'
import { useUserStore } from '@/stores'
import { showToast } from 'vant'

export const baseURL='https://consult-api.itheima.net/'
const instance = axios.create({
  //  1. 基础地址，超时时间
  baseURL,
  timeout: 10000,
})

instance.interceptors.request.use(
  (config) => {
    //  2. 携带token
    const store = useUserStore()
    if (store.user?.token && config.headers) {
      config.headers.Authorization = `Bearer ${store.user.token}`
    }
    return config
  },
  (err) => Promise.reject(err),
)
instance.interceptors.response.use(
  (res) => {
    //  3. 处理业务失败
    if (res.data.code !== 10000) {
      //错误提示
      showToast(res.data.message || '请求失败，请稍后重试')
      //返回 错误的promise
      return Promise.reject(res.data)
      //传入 code 将来 catch的时候可以用
    }
    //  4. 摘取核心响应数据
    return res.data
  },
  (err: AxiosError) => {
    //  5. 处理401错误
    if (err.response?.status === 401) {
      //清除本地存储信息
      const store = useUserStore()
      store.delUser()
      //跳转到登入页面，携带当前访问页面的地址（包含参数的）
      router.push({ path: '/login', query: { returnUrl: router.currentRoute.value.fullPath } })
    }
    return Promise.reject(err)
  },
)

export default instance
type Data<T> = {
  code: number
  message: string
  data: T
}

export const request = <T>(url: string, method: Method = 'GET', subimitData?: object) => {
  //参数：地址 ，请求方式，提交的数据
  //返回值：Promise对象
  return instance.request<Data<T>>({
    url,
    method,
    [method.toUpperCase() === 'GET' ? 'params' : 'data']: subimitData,
  })
}
