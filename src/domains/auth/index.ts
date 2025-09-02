import type { RouteRecordRaw } from 'vue-router'

const auth_router: RouteRecordRaw = {
  path: '/auth',
  name: 'auth',
  children: [
    {
      path: 'login',
      name: 'login',
      component: () => import('./pages/login/index.vue'),
    },
  ],
}

export default auth_router
