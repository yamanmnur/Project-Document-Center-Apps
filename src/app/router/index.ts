import { createRouter, createWebHistory } from 'vue-router'
import auth_router from '@/domains/auth'
import editor_router from '@/domains/editor'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    auth_router,
    editor_router,
    {
      path: '/dashboard',
      name: 'dashboard',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../AboutView.vue'),
    },
  ],
})

export default router
