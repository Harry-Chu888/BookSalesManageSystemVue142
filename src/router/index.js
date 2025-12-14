import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/components/layout/Layout.vue'

/**
 * 说明：
 *  - 不做登录鉴权
 *  - 不做路由守卫
 *  - 所有页面假定“已登录管理员”
 *  - 企业级项目中，Layout 在页面内部引入（你已这么做）
 */

const routes = [
    /**
     * =========================
     * 默认重定向
     * =========================
     */
    {
        path: '/',
        component: Layout,
        redirect: '/books'
    },

    {
        path: '/books',
        name: 'BookList',
        component: () => import('@/pages/Books/BookList.vue')
    },

    /**
     * =========================
     * 库存管理
     * =========================
     */
    {
        path: '/stock',
        name: 'StockList',
        component: () => import('@/pages/Stock/StockList.vue')
    },

    /**
     * =========================
     * 进货管理
     * =========================
     */
    {
        path: '/purchases',
        name: 'PurchaseList',
        component: () => import('@/pages/Purchase/PurchaseList.vue')
    },
    {
        path: '/purchases/add',
        name: 'PurchaseAdd',
        component: () => import('@/pages/Purchase/PurchaseAdd.vue')
    },
    {
        path: '/purchases/edit/:id',
        name: 'PurchaseEdit',
        component: () => import('@/pages/Purchase/PurchaseEdit.vue'),
        props: true
    },
    {
        path: '/purchases/detail/:id',
        name: 'PurchaseDetail',
        component: () => import('@/pages/Purchase/PurchaseDetail.vue'),
        props: true
    },

    /**
     * =========================
     * 销售管理
     * =========================
     */
    {
        path: '/sales',
        name: 'SalesList',
        component: () => import('@/pages/Sales/SalesList.vue')
    },
    {
        path: '/sales/add',
        name: 'SalesAdd',
        component: () => import('@/pages/Sales/SalesAdd.vue')
    },
    {
        path: '/sales/edit/:id',
        name: 'SalesEdit',
        component: () => import('@/pages/Sales/SalesEdit.vue'),
        props: true
    },
    {
        path: '/sales/detail/:id',
        name: 'SalesDetail',
        component: () => import('@/pages/Sales/SalesDetail.vue'),
        props: true
    },

    /**
     * =========================
     * 基础数据管理
     * =========================
     */
    {
        path: '/category',
        name: 'CategoryList',
        component: () => import('@/pages/Category/CategoryList.vue')
    },
    {
        path: '/publisher',
        name: 'PublisherList',
        component: () => import('@/pages/Publisher/PublisherList.vue')
    },

    /**
     * =========================
     * 兜底路由（404）
     * =========================
     */
    {
        path: '/:pathMatch(.*)*',
        redirect: '/'
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
