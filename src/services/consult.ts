import  {request} from "@/utils/request"
import { KnowledgePage, KnowledgeParams } from '@/types/consult'
import { UnwrapRef } from 'vue'

export  const getKnowledgePag = (params: UnwrapRef<KnowledgeParams>) =>
  request<KnowledgePage>('/patient/home/knowledge', 'GET', params)

