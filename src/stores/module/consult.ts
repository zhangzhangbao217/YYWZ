import {PartialConsult} from '@/types/consult'
import {defineStore} from 'pinia'
import {ref} from 'vue'
import { ConsultType } from '@/enums'


export const useConsultStore =defineStore(
  'cp -consult', ()=>{
    const consult =ref<PartialConsult>({})
    //记录问诊类型
    const setType =(type:ConsultType) =>consult.value.type=type
    //记录问诊级别
    const setIllnesType =(type:0 | 1) =>(consult.value.illnessType=type)
  return{consult ,setType ,setIllnesType}
},
  {
    persist:true
  }
  )
