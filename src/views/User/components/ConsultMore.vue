<script setup lang="ts">
//更多操作
import { computed, ref } from 'vue'

const props =defineProps<{
  disabled?: boolean
}>()

const showPopover = ref(false)
const actions = computed(() => [
  { text: '查看处方',  disabled: props.disabled },
  { text: '删除订单' }])

const emit =defineEmits<{
  (e: 'on-preview'): void
  (e: 'on-delete'): void
}>()
const onSelect = (action: { text: string }, i: number) => {
  if (i === 0) {
    //查看处方
   emit('on-preview')
  }
  if (i === 1) {
    //删除订单
    emit('on-delete')
  }
}
</script>

<template>
  <div class="consult-more">
    <van-popover
      placement="top-start"
      v-model:show="showPopover"
      :actions="actions"
      @select="onSelect"
    >
      <template #reference>更多</template>
    </van-popover>
  </div>
</template>

<style scoped lang="scss">
.consult-more {
  color: var(--cp-tag);
  flex: 1;
  font-size: 13px;
}
</style>
