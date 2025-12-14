import { defineStore } from 'pinia'

/**
 * 全局状态管理
 *
 * 设计原则：
 *  - 只存“全局共享”的状态
 *  - 不存页面私有数据
 *  - 不做业务逻辑计算（仅状态）
 */
export const useAppStore = defineStore('app', {
    state: () => ({
        // 当前登录用户（后续可接入登录模块）
        user: {
            username: '管理员'
        },

        // 是否加载中（用于全局 loading）
        loading: false
    }),

    getters: {
        username: (state) => state.user.username,
        isLoading: (state) => state.loading
    },

    actions: {
        setUser(user) {
            this.user = user
        },

        setLoading(flag) {
            this.loading = flag
        }
    }
})
