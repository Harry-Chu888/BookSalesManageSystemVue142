import request from './request'

/**
 * 仓库管理 API
 * 对应后端：WarehouseController
 * BasePath: /api/warehouse
 */
export default {

    /**
     * 查询所有仓库
     * GET /api/warehouse/list
     */
    getWarehouseList() {
        return request({
            url: '/api/warehouse/list',
            method: 'get'
        })
    },

    /**
     * 根据 ID 查询仓库详情
     * GET /api/warehouse/{id}
     */
    getWarehouseById(id) {
        return request({
            url: `/api/warehouse/${id}`,
            method: 'get'
        })
    },

    /**
     * 创建新仓库
     * POST /api/warehouse/create
     */
    createWarehouse(warehouse) {
        return request({
            url: '/api/warehouse/create',
            method: 'post',
            data: warehouse
        })
    },

    /**
     * 更新仓库信息
     * PUT /api/warehouse/update
     * warehouse 对象中必须包含 warehouseId
     */
    updateWarehouse(warehouse) {
        return request({
            url: '/api/warehouse/update',
            method: 'put',
            data: warehouse
        })
    },

    /**
     * 删除仓库
     * DELETE /api/warehouse/delete/{id}
     */
    deleteWarehouse(id) {
        return request({
            url: `/api/warehouse/delete/${id}`,
            method: 'delete'
        })
    }
}
