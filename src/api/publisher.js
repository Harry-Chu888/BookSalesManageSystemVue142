import request from './request'

/**
 * 出版社管理 API
 *
 * 设计原则：
 *  - 与后端 PublisherController 对齐
 *  - 仅负责 HTTP 调用，不处理业务逻辑
 *  - 统一返回 ApiResponse，由全局拦截器处理错误
 */
export default {

    /**
     * 查询所有出版社
     * GET /api/publisher/list
     */
    getPublisherList() {
        return request({
            url: '/api/publisher/list',
            method: 'get'
        })
    },

    /**
     * 根据 ID 查询出版社
     * GET /api/publisher/{id}
     */
    getPublisherById(id) {
        return request({
            url: `/api/publisher/${id}`,
            method: 'get'
        })
    },

    /**
     * 创建出版社
     * POST /api/publisher/create
     */
    createPublisher(publisher) {
        return request({
            url: '/api/publisher/create',
            method: 'post',
            data: publisher
        })
    },

    /**
     * 更新出版社
     * PUT /api/publisher/update
     */
    updatePublisher(publisher) {
        return request({
            url: '/api/publisher/update',
            method: 'put',
            data: publisher
        })
    },

    /**
     * 删除出版社
     * DELETE /api/publisher/delete/{id}
     */
    deletePublisher(id) {
        return request({
            url: `/api/publisher/delete/${id}`,
            method: 'delete'
        })
    }
}
