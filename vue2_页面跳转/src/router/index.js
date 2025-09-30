import Vue from 'vue'
import VueRouter from 'vue-router'
import HomePage from '@/views/HomePage.vue'
import AboutPage from '@/views/AboutPage.vue'
import PersonPage from '@/views/PersonPage.vue'
import MessagesPage from '@/views/messagesPage.vue'  // 修正导入名称
import SettingsPage from '@/views/settingsPage.vue'  // 修正导入名称

Vue.use(VueRouter)

const routes = [
  {
    path: '/home',
    name: 'HomePage',
    component: HomePage
  },
  {
    path: '/about',
    name: 'AboutPage',
    component: AboutPage
  },
  {
    path: '/person',
    name: 'PersonPage',
    component: PersonPage
  },
  {
    path: '/messages',
    name: 'messagesPage',
    component: MessagesPage  // 使用正确的组件名称
  },
  {
    path: '/settings',
    name: 'settingsPage',
    component: SettingsPage  // 使用正确的组件名称
  },
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router