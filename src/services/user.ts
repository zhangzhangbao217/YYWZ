import { CodeType, Patient, PatientList, User, UserInfo, } from '@/types/user'
import { request } from '@/utils/request'



//密码登入
export const loginByPassword = (mobile: string, password: string) =>
  request<User>('login/password', 'POST', { mobile, password })

//发送验证码
export const sendMobileCode = (mobile: string, type: CodeType) =>
  request('code', 'GET', { mobile, type })

//短信登入
export const loginByMobile = (mobile: string, code: string) =>
  request<User>('login', 'POST', { mobile, code })
//获取用户信息
export const getUserInfo =() =>request<UserInfo>('patient/myUser')

//获取患者信息列表
export  const getPatientList =()=>request<PatientList>('patient/mylist')

//添加患者的API
export  const   addPatient =(Patient:Patient)=>request('/patient/add','POST',Patient)

//编辑患者

export  const  editPatient =(Patient:Patient) =>request('/patient/update','PUT',Patient)

//删除患者
export  const  delPatient =(id:string) =>request(`/patient/del/${id}`,'DELETE')

//患者详情
export const getPatientDetail =(id:string)=>request<Patient>(`patient/info/${id}`)


//未读消息
export const getUnreadMessage =()=>request<number>('patient/message/unRead/all')


export  const  loginByQQ =(openId:string)=>request<User>('/login/thirdparty','POST',{
  openId,
  source:'qq'
})

export const binMobile =(data:{
  mobile: string,
  code: string,
  openId:string
})=>request('/login/binding','POST',data)
