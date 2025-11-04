import type { User } from '/@types/user/'
import { request } from '@/utils/request'

//密码登入
export const loginByPassword = (mobile: string, password: string) =>
  request<User>('login/password', 'POST', { mobile, password })

//发送验证码
export const sendMobileCode = (mobile: string, type: CodeType) =>
  request('code', 'GET', { mobile, type })

//短信登入
export const loginByMoblie = (mobile: string, code: string) =>
  request<User>('login', 'POST', { mobile, code })
