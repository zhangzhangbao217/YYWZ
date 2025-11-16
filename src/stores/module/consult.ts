import {PartialConsult} from '@/types/consult'
import {defineStore} from 'pinia'
import {ref} from 'vue'
import { ConsultType } from '@/enums'


export const useConsultStore =defineStore(
  'cp -consult', ()=>{
    const consult =ref<PartialConsult>({})
    //记录问诊类型
    const setType =(type:ConsultType) =>consult.value.type=type
  return{consult ,setType}
},
  {
    persist:true
  }
  )
