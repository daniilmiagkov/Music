import {defineStore} from 'pinia'
import { ref, useId } from 'vue'

export const useUserStore = defineStore('user', () => {
  const userId = ref('u' + useId())
  const userName = ref<null | string>(null)

  function setName(name: string) {
    userName.value = name
  }
  return {
    userId,
    userName,
    setName
  }
})