import { createRouter, createWebHistory } from 'vue-router'
import ProductsPage from '@/pages/ProductsPage.vue'
import ProductFormPage from '@/pages/ProductFormPage.vue'
import MovementsPage from '@/pages/MovementsPage.vue'
import ReportsPage from '@/pages/ReportsPage.vue'

const routes = [

    { path: '/', redirect: '/produtos' },
    { path: '/produtos', component: ProductsPage },
    { path: '/produtos/novo', component: ProductFormPage },
    { path: '/produtos/:id', component: ProductFormPage, props: true },
    { path: '/movimentacoes', component: MovementsPage },
    { path: '/relatorios', component: ReportsPage },
]

export default createRouter({ history: createWebHistory(), routes })
