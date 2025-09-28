<script lang="ts" setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
const route = useRoute()
const roomId = computed(() => route.params.id)
</script>

<template>
  roomId: {{ roomId }}
</template>