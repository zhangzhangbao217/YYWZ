import axios from 'axios'
import { useUserStore } from '@/stores'
import { showToast } from 'vant'

const instance = axios.create({
  //  1. 基础地址，超时时间
  baseURL: 'https://consult-api.itheima.net/',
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
  (err) => {
    //  5. 处理401错误
    return Promise.reject(err)
  },
)

export default instance
