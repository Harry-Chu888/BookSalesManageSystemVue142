import request from './request'

/**
 * 销售管理 API
 *
 * 说明：
 *  - 包含销售主单 + 销售明细两部分
 *  - 与 SalesOrderController / SalesOrderDetailController 完全对齐
 *  - 仅负责 HTTP 调用，不做任何业务处理
 */
export default {

    /**
     * 分页查询销售单
     * GET /api/salesOrders?page=&size=
     */
    getSalesOrderList(page = 1, size = 20) {
        return request({
            url: '/api/salesOrders',
            method: 'get',
            params: { page, size }
        })
    },

    /**
     * 根据 ID 查询销售单
     * GET /api/salesOrders/{soid}
     */
    getSalesOrderById(soid) {
        return request({
            url: `/api/salesOrders/${soid}`,
            method: 'get'
        })
    },

    /**
     * 创建销售单（仅主表）
     * POST /api/salesOrders
     */
    createSalesOrder(order) {
        return request({
            url: '/api/salesOrders',
            method: 'post',
            data: order
        })
    },

    /**
     * 更新销售单（仅主表）
     * PUT /api/salesOrders/{soid}
     */
    updateSalesOrder(soid, order) {
        return request({
            url: `/api/salesOrders/${soid}`,
            method: 'put',
            data: order
        })
    },

    /**
     * 删除销售单
     * DELETE /api/salesOrders/{soid}
     */
    deleteSalesOrder(soid) {
        return request({
            url: `/api/salesOrders/${soid}`,
            method: 'delete'
        })
    },

    /**
     * 查询所有销售明细
     * GET /api/salesOrderDetails
     */
    getSalesDetailList() {
        return request({
            url: '/api/salesOrderDetails',
            method: 'get'
        })
    },

    /**
     * 根据销售单 ID 查询明细
     * GET /api/salesOrderDetails/order/{soid}
     */
    getSalesDetailsByOrderId(soid) {
        return request({
            url: `/api/salesOrderDetails/order/${soid}`,
            method: 'get'
        })
    },

    /**
     * 创建销售明细
     * POST /api/salesOrderDetails
     * ⚠ 会触发库存扣减（由后端完成）
     */
    createSalesDetail(detail) {
        return request({
            url: '/api/salesOrderDetails',
            method: 'post',
            data: detail
        })
    },

    /**
     * 更新销售明细
     * PUT /api/salesOrderDetails/{id}
     */
    updateSalesDetail(id, detail) {
        return request({
            url: `/api/salesOrderDetails/${id}`,
            method: 'put',
            data: detail
        })
    },

    /**
     * 删除销售明细
     * DELETE /api/salesOrderDetails/{id}
     * ⚠ 后端应处理库存回滚
     */
    deleteSalesDetail(id) {
        return request({
            url: `/api/salesOrderDetails/${id}`,
            method: 'delete'
        })
    }
}
