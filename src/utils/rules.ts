//提供校验规则
import { FieldRule } from 'vant'

const mobileRules: ({ required: boolean; message: string } | { pattern: RegExp; message: string })[] = [
  { required: true, message: '请输入手机号' },
  { pattern: /^1[3-9]\d{9}$/, message: '手机号不正确' },
]

const passwordRules: ({ required: boolean; message: string } | { pattern: RegExp; message: string })[] = [
  { required: true, message: '请输入密码' },
  { pattern: /^\w{8,24}$/, message: '密码必须是8~24位' },
]
const codeRules: ({ required: boolean; message: string } | { pattern: RegExp; message: string })[] = [
  { required: true, message: '请输入短信验证码' },
  { pattern: /^\d{6}$/, message: '验证码是6个数字' },
]
const  nameRules: FieldRule []=[
  {required:true,message:'请输入真实姓名'},
  {pattern: /^[\u4e00-\u9fa5]{2,16}$/ ,message:'中文字符2-16个字符'}
]
const  idCardRules: FieldRule []=[
  {required:true,message:'请输入身份证号码'},
  {pattern: /^[1-9]\d{5}(18|19|([23]\d))\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/ ,message:'身份证号码格式错误'}
]


export { mobileRules, passwordRules, codeRules ,nameRules ,idCardRules}
