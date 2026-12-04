import { createRouter, createWebHistory } from 'vue-router'
import store from '@/store/index.js'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { left: 0, top: 0 }
  },
  routes: [
    {
      path: '/',
      redirect: '/signin',
    },
    // Rotas de autenticação
    {
      path: '/signin',
      name: 'Signin',
      component: () => import('../views/auth/signin.vue'),
      meta: {
        title: 'Acessar',
      },
    },
    {
      path: '/login',
      redirect: '/signin',
    },
    {
      path: '/esqueci-senha',
      name: 'EsqueciSenha',
      component: () => import('../views/auth/forgot-password.vue'),
      meta: {
        title: 'Esqueci a senha',
      },
    },
    {
      path: '/signup',
      name: 'Signup',
      component: () => import('../views/auth/signup.vue'),
      meta: {
        title: 'Signup',
      },
    },
    {
      path: '/logout',
      name: 'Logout',
      component: () => import('../views/auth/Logout.vue'),
      meta: {
        title: 'Sair',
      },
    },
    // Rotas do menu atual
    {
      path: '/admin',
      redirect: '/admin/overview',
    },
    {
      path: '/admin/overview',
      name: 'admin.overview',
      component: () => import('../views/Dashboard/Overview.vue'),
      meta: {
        title: 'Dashboard',
      },
    },
    {
      path: '/admin/stats',
      name: 'admin.stats',
      redirect: '/meu-perfil',
    },
    {
      path: '/admin/clientes',
      name: 'admin.clientes',
      component: () => import('../views/Cliente/Listar.vue'),
      meta: {
        title: 'Meus Clientes',
      },
    },
    {
      path: '/admin/crm',
      name: 'admin.crm',
      component: () => import('../views/Crm/Atendimento.vue'),
      meta: {
        title: 'CRM',
      },
    },
    {
      path: '/admin/crm/relatorios',
      name: 'admin.crm.relatorios',
      component: () => import('../views/Crm/Relatorios.vue'),
      meta: {
        title: 'Relatórios CRM',
        requiresProfile: 1,
      },
    },
    {
      path: '/admin/crm/pesquisas',
      name: 'admin.crm.pesquisas',
      component: () => import('../views/Crm/Pesquisas.vue'),
      meta: {
        title: 'Pesquisas CRM',
        requiresProfile: [1, 6],
      },
    },
    {
      path: '/admin/crm/academia',
      name: 'admin.crm.academia',
      component: () => import('../views/Crm/Academia.vue'),
      meta: {
        title: 'Academia CRM',
        requiresProfile: [1, 6],
      },
    },
    {
      path: '/admin/crm/tarefas',
      name: 'admin.crm.tarefas',
      component: () => import('../views/Crm/Tarefas.vue'),
      meta: {
        title: 'Tarefas',
      },
    },
    {
      path: '/admin/crm/oportunidades/funis',
      redirect: '/admin/crm/oportunidades/configuracoes',
    },
    {
      path: '/admin/crm/oportunidades/configuracoes',
      name: 'admin.crm.oportunidades.configuracoes',
      component: () => import('../views/Crm/Configuracoes.vue'),
      meta: {
        title: 'Configurações CRM',
      },
    },
    {
      path: '/admin/crm/oportunidades/:id',
      name: 'admin.crm.oportunidades.detalhe',
      component: () => import('../views/Crm/OportunidadeDetalhe.vue'),
      meta: {
        title: 'Oportunidade',
      },
    },
    {
      path: '/admin/crm/oportunidades',
      name: 'admin.crm.oportunidades',
      component: () => import('../views/Crm/Oportunidades.vue'),
      meta: {
        title: 'Oportunidades',
      },
    },
    {
      path: '/admin/clientes/boletos/:id',
      name: 'admin.clientes.boletos',
      component: () => import('../views/Cliente/Boletos.vue'),
      meta: {
        title: 'Boletos',
      },
    },
    {
      path: '/admin/clientes/dominio/:id',
      name: 'admin.clientes.dominio',
      component: () => import('../views/Cliente/Dominio.vue'),
      meta: {
        title: 'Domínio',
      },
    },
    {
      path: '/admin/clientes/notas/:id',
      name: 'admin.clientes.notas',
      component: () => import('../views/Cliente/NotasFiscais.vue'),
      meta: {
        title: 'Notas',
      },
    },
    {
      path: '/admin/clientes/alterar/:id',
      name: 'admin.clientes.alterar',
      component: () => import('../views/Cliente/Alterar.vue'),
      meta: {
        title: 'Alterar Cliente',
      },
    },
    {
      path: '/admin/desbloqueio',
      name: 'admin.desbloqueio',
      component: () => import('../views/Cliente/DesbloqueioListar.vue'),
      meta: {
        title: 'Desbloqueio',
      },
    },
    {
      path: '/admin/desbloqueio/alterar/:id',
      name: 'admin.desbloqueio.alterar',
      component: () => import('../views/Cliente/DesbloqueioAlterar.vue'),
      meta: {
        title: 'Alterar',
      },
    },
    {
      path: '/admin/extrato',
      name: 'admin.extrato',
      component: () => import('../views/Extrato/Listar.vue'),
      meta: {
        title: 'Extrato Mensal',
      },
    },
    {
      path: '/admin/vendas/comissao',
      name: 'admin.vendas.comissao',
      component: () => import('../views/Vendas/Comissao.vue'),
      meta: {
        title: 'Vendas / Comissão',
        requiresProfile: [1, 6],
      },
    },
    {
      path: '/admin/usuarios',
      name: 'admin.usuarios',
      component: () => import('../views/Usuario/Listar.vue'),
      meta: {
        title: 'Usuários',
        requiresProfile: 1,
      },
    },
    {
      path: '/admin/usuarios/alterar/:id',
      name: 'admin.usuarios.alterar',
      component: () => import('../views/Usuario/Alterar.vue'),
      meta: {
        title: 'Alterar Usuário',
        requiresProfile: 1,
      },
    },
    {
      path: '/admin/query-database',
      name: 'admin.query-database',
      component: () => import('../views/QueryDatabase/QueryDatabase.vue'),
      meta: {
        title: 'Alterar Databases',
      },
    },
    {
      path: '/admin/query-database/remover-contas-testes',
      name: 'admin.query-database.remover-contas-testes',
      component: () => import('../views/QueryDatabase/RemoverContasTestes.vue'),
      meta: {
        title: 'Remover contas Testes',
        requiresProfile: 1,
      },
    },
    {
      path: '/admin/query-database/exportar-emails',
      name: 'admin.query-database.exportar-emails',
      component: () => import('../views/QueryDatabase/ExportarEmails.vue'),
      meta: {
        title: 'Exportar E-mails',
        requiresProfile: 1,
      },
    },
    {
      path: '/admin/query-database/exportar-pessoas',
      name: 'admin.query-database.exportar-pessoas',
      component: () => import('../views/QueryDatabase/ExportarPessoas.vue'),
      meta: {
        title: 'Exportar Pessoas',
        requiresProfile: 1,
      },
    },
    {
      path: '/admin/chat',
      name: 'admin.chat',
      component: () => import('../views/Chat/Listar.vue'),
      meta: {
        title: 'Chat Online',
      },
    },
    {
      path: '/admin/tickets',
      name: 'admin.tickets',
      component: () => import('../views/Tickets/Admin/Listar.vue'),
      meta: {
        title: 'Tickets',
      },
    },
    {
      path: '/admin/tickets/novo',
      name: 'admin.tickets.criar',
      component: () => import('../views/Tickets/Admin/Criar.vue'),
      meta: {
        title: 'Criar Ticket',
      },
    },
    {
      path: '/admin/tickets/:id',
      name: 'admin.tickets.detalhe',
      component: () => import('../views/Tickets/Admin/Detalhe.vue'),
      meta: {
        title: 'Detalhe Ticket',
      },
    },
    {
      path: '/portal/tickets',
      name: 'portal.tickets',
      component: () => import('../views/Tickets/Portal/Listar.vue'),
      meta: {
        title: 'Portal Tickets',
      },
    },
    {
      path: '/portal/tickets/:id',
      name: 'portal.tickets.detalhe',
      component: () => import('../views/Tickets/Portal/Detalhe.vue'),
      meta: {
        title: 'Portal Ticket Detalhe',
      },
    },
    {
      path: '/meu-perfil',
      name: 'MeuPerfil',
      component: () => import('../views/Others/Meu-perfil.vue'),
      meta: {
        title: 'Meu perfil',
      },
    },
  ],
})

export default router

router.beforeEach((to, from, next) => {
  const title = (to.meta.title as string) ?? 'Sistema Jobb- Admin'
  document.title = title ? `${title} | Sistema Jobb- Admin` : 'Sistema Jobb- Admin'

  const requiredProfile = to.meta.requiresProfile as number | number[] | undefined
  if (requiredProfile != null) {
    const userData = store.state.Login?.data || {}
    const userProfile = userData.id_perfil ?? userData.id_usuario_tipo ?? null
    const allowed = Array.isArray(requiredProfile)
      ? requiredProfile.includes(Number(userProfile))
      : userProfile === requiredProfile
    if (!allowed) {
      next({ path: '/admin/overview' })
      return
    }
  }
  next()
})
