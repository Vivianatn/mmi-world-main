import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import About from '../views/About.vue'
import Pays from '../views/Pays.vue'
import FichePays from '../views/FichePays.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Home,
      name: 'home'
    },
    {
      path: '/about',
      component: About,
      name: 'about'
    },
    {
      path: '/pays',
      component: Pays,
      name: 'pays'
    },
    {
    path: '/fiche-pays/:nom',
    component: FichePays,
    name: 'fiche-pays'
    }

  ]
})

export default router
