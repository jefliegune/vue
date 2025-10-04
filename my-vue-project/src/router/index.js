import { createRouter, createWebHistory } from 'vue-router';
import Dept from '@/component/Dept.vue';
import MyWeb from '@/component/MyWeb.vue';
import Employee from '@/component/Employee.vue';

const routes = [
  { path: '/dept', component: Dept },
  {path:'/employee',component:Employee},
  { path: '/index', component: MyWeb },

];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;