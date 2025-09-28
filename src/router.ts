import { createRouter, createWebHistory } from "vue-router"
import Lobby from "./components/Lobby.vue"

const routes = [
  {path: '/', component: Lobby, name: 'lobby'}
]

export const router = createRouter({
  history: createWebHistory(), 
  routes
})
