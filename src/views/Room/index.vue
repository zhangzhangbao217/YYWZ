<script setup lang="ts">
import RoomStatus from './components/RoomStatus.vue'
import RoomAction from './components/RoomAction.vue'
import RoomMessage from './components/RoomMessage.vue'
import io, { Socket } from 'socket.io-client'
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import { baseURL } from '@/utils/request'
import { useUserStore } from '@/stores'
import { useRoute } from 'vue-router'
import { Message, TimeMessages } from '@/types/room'
import { MsgType, OrderType } from '@/enums'
import { ConsultOrderItem, Image } from '@/types/consult'
import { getConsultOrderDetail } from '@/services/consult'

const consult = ref<ConsultOrderItem>()
const loadConsult = async () => {
  const res = await getConsultOrderDetail(route.query.orderId as string)
  consult.value = res.data.data
}

const store = useUserStore()
const route = useRoute()
const list = ref<Message[]>([])
let socket: Socket
onMounted(() => {
  // console.log( route.query.orderId)
  loadConsult()
  socket = io(baseURL, {
    auth: {
      token: `Bearer ${store.user?.token}`,
    },
    query: {
      orderId: route.query.orderId,
    },
  })
  socket.on('connect', () => {
    console.log('连接成功')
  })
  socket.on('disconnect', () => {
    console.log('连接关闭')
  })
  socket.on('error', (err) => {
    console.log('发生错误', err)
  })
  //获取聊天记录，如果是对一次（默认消息）
  socket.on('chatMsgList', ({ data }: { data: TimeMessages[] }) => {
    //data数据===>[{createTime},...items]
    const arr: Message[] = []
    data.forEach((item) => {
      arr.push({
        msgType: MsgType.Notify,
        msg: {
          content: item.createTime,
        },
        createTime: item.createTime,
        id: item.createTime,
      })
      arr.push(...item.items)
    })
    //追加消息列表
    list.value.unshift(...arr)
  })
  //监听订单状态变化
  socket.on('statusChange', () => loadConsult())
  //接受聊天信息
  socket.on('receiveChatMsg', async (event) => {
    list.value.push(event)
    await nextTick()
    window.scrollTo(0, document.body.scrollHeight)
  })
})

onUnmounted(() => {
  socket.close()
})
//发送文字信息
const onSendText = (text: string) => {
  socket.emit('sendText', {
    form: store.user?.id,
    to: consult.value?.docInfo?.id,
    msgType: MsgType.MsgText,
    msg: {
      consult: text,
    },
  })
}
//发送图片信息
const onSendImage = (image: Image) => {
  socket.emit('sendChatMsg',{
    form: store.user?.id,
    to: consult.value?.docInfo?.id,
    msgType:MsgType.MsgImage,
    msg:{
      picture: image,
    }
  })
}
</script>
<template>
  <div class="room-page">
    <cp-nav-bar title="问诊室"></cp-nav-bar>
    <!--状态栏 -->
    <room-status :status="consult?.status" :countdown="consult?.countdown" />
    <!-- 消息-->
    <room-message v-for="item in list" :key="item.id" :item="item" />
    <!--操作栏-->
    <room-action
      @send-text="onSendText"
      @send-image="onSendImage"
      :disabled="consult?.status !== OrderType.ConsultChat"
    />
  </div>
</template>
<style scoped lang="scss">
.room-page {
  padding-top: 90px;
  padding-bottom: 60px;
  min-height: 100vh;
  box-sizing: border-box;
  background-color: var(--cp-bg);
  .van-pull-refresh {
    width: 100%;
    min-height: calc(100vh - 150px);
  }
}
</style>
