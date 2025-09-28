import {defineStore} from 'pinia'
import { ref, useId } from 'vue'

export const useUserStore = defineStore('user', () => {
  const id = ref('u' + useId())
  const name = ref<null | string>(null)

  function setName(_name: string) {
    name.value = _name
  }
  return {
    id,
    name,
    setName
  }
})