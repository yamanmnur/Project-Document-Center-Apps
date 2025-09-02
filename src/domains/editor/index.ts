import type { RouteRecordRaw } from 'vue-router'

const editor_router: RouteRecordRaw = {
  path: '/editor',
  name: 'editor',
  children: [
    {
      path: 'doc',
      name: 'doc',
      component: () => import('./pages/index.vue'),
    },
  ],
}

export default editor_router
