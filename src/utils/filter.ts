//获取患病时间
import { IllnessTime } from '@/enums'
import { flagOptions, timeOptions } from '@/services/constants'

export const getIllnessTimeText = (time: IllnessTime) =>
  timeOptions.find((item) => item.value === time)?.label
//获取是否就诊
export const getConsultFlagText = (flag: 0 | 1) => flagOptions.find((item) => item.value === flag)?.label
