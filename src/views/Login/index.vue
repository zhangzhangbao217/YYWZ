<template>
  <div class="login-page">
    <cp-nav-bar @click-right="fn" title="登入" rightText="注册"></cp-nav-bar>
    <van-button>按钮</van-button>
    <van-checkbox>复选框</van-checkbox>
  </div>
</template>

<script setup lang="ts">
const fn = () => {
  console.log('点击了注册')
}
</script>

<style scoped lang="scss"></style>
