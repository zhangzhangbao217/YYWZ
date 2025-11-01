<script setup lang="ts">
import { Button as VanButton } from 'vant'
// 导入定义好的 useUserStore（路径根据实际情况修改）
import { useUserStore } from '@/stores'
import { request } from './utils/request'

const store = useUserStore() // 现在可以正确使用了
const getUser = () => {
  // axios.request({
  //   url: 'patient/myUser',
  //   method: 'get',
  // })
  request('patient/myUser', 'GET', { test: 1 })
}

//测试登入
const login = () => {
  // axios
  //   .request({
  //     url: 'login/password',
  //     method: 'post',
  //     data: {
  //       mobile: '13211112222',
  //       password: 'abc12345',
  //     },
  //   })
  //判断响应数据的类型是否正确？如果不正确，怎么去设置
  request<User>('login/password', 'POST', {
    mobile: '13211112222',
    password: 'abc12345',
  })
    .then((res) => {
      console.log('成功', res.data.account)
    })
    .catch((err) => {
      console.log('失败', err)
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
    <van-button @click="login">接口登入</van-button>
  </div>
</template>
