import request from './request'

/**
 * 图书库存管理 API
 * 对应后端：BookStockController
 * BasePath: /api/stock
 */
export default {

    /**
     * 查询所有库存记录
     * GET /api/stock/list
     */
    getStockList() {
        return request({
            url: '/api/stock/list',
            method: 'get'
        })
    },

    /**
     * 根据图书 ID 查询库存
     * GET /api/stock/book/{bookId}
     */
    getStockByBookId(bookId) {
        return request({
            url: `/api/stock/book/${bookId}`,
            method: 'get'
        })
    },

    /**
     * 根据仓库 ID 查询库存
     * GET /api/stock/warehouse/{warehouseId}
     */
    getStockByWarehouseId(warehouseId) {
        return request({
            url: `/api/stock/warehouse/${warehouseId}`,
            method: 'get'
        })
    },

    /**
     * 手动调整库存数量
     * PUT /api/stock/adjust
     *
     * stock 对象示例：
     * {
     *   bookId: 1,
     *   warehouseId: 2,
     *   quantity: 100
     * }
     */
    adjustStock(stock) {
        return request({
            url: '/api/stock/adjust',
            method: 'put',
            data: stock
        })
    },

    /**
     * 查询某本书在所有仓库的总库存
     * GET /api/stock/total/{bookId}
     */
    getTotalStockByBookId(bookId) {
        return request({
            url: `/api/stock/total/${bookId}`,
            method: 'get'
        })
    }
}
