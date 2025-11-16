import  {request} from "@/utils/request"
import {
  DoctorPage,
  FollowType,
  KnowledgePage,
  KnowledgeParams,
  PageParams,
  TopDep,
} from '@/types/consult'
import { UnwrapRef } from 'vue'

export  const getKnowledgePag = (params: UnwrapRef<KnowledgeParams>) =>
  request<KnowledgePage>('/patient/home/knowledge', 'GET', params)

export const  getDoctorPage =(params :PageParams) =>
  request<DoctorPage>('/home/page/doc','GET',params)

export  const followOrUnfollow =(id:string,type: FollowType = 'doc')=>
  request('/like','POST',{id,type})

export  const getAllDep =()=> request<TopDep>('/dep/all')
