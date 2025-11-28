
import { onMounted, ref } from 'vue'
import { ConsultOrderItem, FollowType } from '@/types/consult'
import { cancelOrder, deleteOrder, followOrUnfollow, getPrescriptionPic } from '@/services/consult'
import { showImagePreview, showLoadingToast, showToast } from 'vant'
import { OrderType } from '@/enums'
import { OrderDetail } from '@/types/order'
import { getMedicalOrderDetail } from '@/services/order'
//vue3概念： 通过组合式API封装 数据逻辑 在一起的函数，组合式函数 useXxx
// composable
export  const useFollow =(type:FollowType='doc')=>{
  const loading =ref(false)
  const follow = async (item:{id:string; likeFlag:0|1}) => {
    loading.value = true
    try {
      await  followOrUnfollow(item.id,type)
      item.likeFlag =item.likeFlag ===1 ? 0 :1
    }finally {
      loading.value = false
    }
  }
  return {loading,follow}
}
//提供查看处方
export const useShowPrescription =()=>{
  const onShowPrescription =async  (id?:string) => {
    if(id){
      const res =await getPrescriptionPic(id)
      showImagePreview(res.data.url)
    }
  }
  return{onShowPrescription}
}

//取消订单
 export const useCancelOrder =()=>{
   //取消订单
   const loading = ref(false)
   const cancelConsultOrder = async (item: ConsultOrderItem) => {
     try {
       loading.value = true
       await cancelOrder(item.id)
       item.status = OrderType.ConsultCancel
       item.statusValue = '已取消'
       showLoadingToast('取消成功')
       // eslint-disable-next-line @typescript-eslint/no-unused-vars
     } catch (error) {
       showToast('取消失败')
     } finally {
       loading.value = false
     }
   }
   return {loading,cancelConsultOrder}
 }
 //删除订单
 export  const useDeleteOrder =(cb:()=>void)=>{
   const loading = ref(false)
   const deleteConsultOrder = async (item: ConsultOrderItem) => {
     try {
       loading.value = true
       await deleteOrder(item.id)
       showToast('删除成功')
       // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      cb && cb()
       // eslint-disable-next-line @typescript-eslint/no-unused-vars
     }catch(error){
       showToast('删除失败')
     }finally {
       loading.value = false
     }

   }
   return {loading,deleteConsultOrder}
 }

 export const useOrderDetail =(id:string)=>{
  const loading = ref(false)
   const order = ref<OrderDetail>()
   onMounted(async () => {
     try {
     loading.value = true
     const res = await getMedicalOrderDetail(id)
     order.value = res.data
       }finally {
       loading.value = false
     }
   })
   return {loading,order}
 }
