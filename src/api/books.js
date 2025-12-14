import request from './request'

/**
 * 图书管理 API
 * 对应后端：BookController
 * BasePath: /api/book
 */
export default {

    /**
     * 查询所有图书
     * GET /api/book/list
     */
    getBookList() {
        return request({
            url: '/api/book/list',
            method: 'get'
        })
    },

    /**
     * 根据 ID 查询图书详情
     * GET /api/book/{id}
     */
    getBookById(id) {
        return request({
            url: `/api/book/${id}`,
            method: 'get'
        })
    },

    /**
     * 创建图书
     * POST /api/book/create
     */
    createBook(book) {
        return request({
            url: '/api/book/create',
            method: 'post',
            data: book
        })
    },

    /**
     * 更新图书
     * PUT /api/book/update
     */
    updateBook(book) {
        return request({
            url: '/api/book/update',
            method: 'put',
            data: book
        })
    },

    /**
     * 删除图书
     * DELETE /api/book/delete/{id}
     */
    deleteBook(id) {
        return request({
            url: `/api/book/delete/${id}`,
            method: 'delete'
        })
    }
}
