import { createRouter, createWebHistory } from 'vue-router'
import { iniciarAuth, recuperacaoEmAndamento, useAuth } from '@/composables/useAuth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/dashboard' },
    { path: '/login', name: 'login', component: () => import('@/views/LoginView.vue'), meta: { publica: true } },
    { path: '/cadastre-se', name: 'cadastro', component: () => import('@/views/CadastroView.vue'), meta: { publica: true } },
    { path: '/recuperar-senha', name: 'recuperar-senha', component: () => import('@/views/RecuperarSenhaView.vue'), meta: { publica: true } },
    { path: '/redefinir-senha', name: 'redefinir-senha', component: () => import('@/views/RedefinirSenhaView.vue'), meta: { publica: true } },
    { path: '/dashboard', name: 'dashboard', component: () => import('@/views/DashboardView.vue') },
    { path: '/chamados', name: 'chamados', component: () => import('@/views/ChamadosListView.vue') },
    { path: '/chamados/novo', name: 'chamado-novo', component: () => import('@/views/ChamadoFormView.vue') },
    { path: '/chamados/:id', name: 'chamado-detalhe', component: () => import('@/views/ChamadoDetalheView.vue') },
    { path: '/chamados/:id/editar', name: 'chamado-editar', component: () => import('@/views/ChamadoFormView.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/dashboard' },
  ],
})

router.beforeEach(async (to) => {
  await iniciarAuth()
  const { user } = useAuth()

  // Uma sessão de recuperação tem prioridade sobre o redirecionamento do dashboard.
  if (recuperacaoEmAndamento.value && to.name !== 'redefinir-senha') {
    return { name: 'redefinir-senha', replace: true }
  }

  if (!to.meta.publica && !user.value) return { name: 'login' }
  if ((to.name === 'login' || to.name === 'cadastro') && user.value) return { name: 'dashboard' }
})

export default router
