import request from './request'

/**
 * 图书分类管理 API
 *
 * 设计原则：
 *  - 与 CategoryController 对齐
 *  - 仅封装 HTTP 调用，不做任何业务处理
 *  - 统一使用 ApiResponse 作为返回结构
 */
export default {

    /**
     * 查询所有分类
     * GET /api/category/list
     */
    getCategoryList() {
        return request({
            url: '/api/category/list',
            method: 'get'
        })
    },

    /**
     * 根据 ID 查询分类
     * GET /api/category/{id}
     */
    getCategoryById(id) {
        return request({
            url: `/api/category/${id}`,
            method: 'get'
        })
    },

    /**
     * 创建分类
     * POST /api/category/create
     */
    createCategory(category) {
        return request({
            url: '/api/category/create',
            method: 'post',
            data: category
        })
    },

    /**
     * 更新分类
     * PUT /api/category/update
     */
    updateCategory(category) {
        return request({
            url: '/api/category/update',
            method: 'put',
            data: category
        })
    },

    /**
     * 删除分类
     * DELETE /api/category/delete/{id}
     */
    deleteCategory(id) {
        return request({
            url: `/api/category/delete/${id}`,
            method: 'delete'
        })
    }
}
