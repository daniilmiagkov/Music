import { createRouter, createWebHistory } from "vue-router"
import Lobby from "./components/Lobby.vue"
import Room from "./components/Room.vue"

const routes = [
  {path: '/', component: Lobby, name: 'lobby'},
  {path: '/room/:id', component: Room, name: 'room'}
]

export const router = createRouter({
  history: createWebHistory(), 
  routes
})
