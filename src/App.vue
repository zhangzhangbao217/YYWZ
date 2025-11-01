<script setup lang="ts">
import { Button as VanButton } from 'vant'
// 导入定义好的 useUserStore（路径根据实际情况修改）
import { useUserStore } from '@/stores'
import axios from './utils/request'

const store = useUserStore() // 现在可以正确使用了
const getUser = () => {
  axios.request({
    url: 'patient/myUser',
    method: 'get',
  })
}
</script>
<template>
  <div>
    App{{ store.user }}
    <van-button
      type="primary"
      @click="
        store.setUser({
          id: '1',
          avatar: '1',
          token: '1',
          mobile: '1',
          account: '1',
        })
      "
      >登入</van-button
    >
    <van-button type="primary" @click="store.delUser()">退出</van-button>
    <van-button @click="getUser">获取用户信息</van-button>
  </div>
</template>
