import request from './request'

/**
 * 进货管理 API
 * 包含：
 *  - 进货单主表（PurchaseOrder）
 *  - 进货明细表（PurchaseOrderDetail）
 */
export default {

    /**
     * 分页查询进货单列表
     * GET /api/purchaseOrders/list
     */
    getPurchaseOrderList(params = { page: 1, size: 10 }) {
        return request({
            url: '/api/purchaseOrders/list',
            method: 'get',
            params
        })
    },

    /**
     * 根据 POID 查询进货单
     * GET /api/purchaseOrders/{poid}
     */
    getPurchaseOrderById(poid) {
        return request({
            url: `/api/purchaseOrders/${poid}`,
            method: 'get'
        })
    },

    /**
     * 创建进货单
     * POST /api/purchaseOrders
     */
    createPurchaseOrder(order) {
        return request({
            url: '/api/purchaseOrders',
            method: 'post',
            data: order
        })
    },

    /**
     * 更新进货单
     * PUT /api/purchaseOrders/{poid}
     */
    updatePurchaseOrder(poid, order) {
        return request({
            url: `/api/purchaseOrders/${poid}`,
            method: 'put',
            data: order
        })
    },

    /**
     * 删除进货单
     * DELETE /api/purchaseOrders/{poid}
     */
    deletePurchaseOrder(poid) {
        return request({
            url: `/api/purchaseOrders/${poid}`,
            method: 'delete'
        })
    },

    /**
     * 分页查询所有进货明细
     * GET /api/purchaseOrderDetails
     */
    getPurchaseDetailList(params = { page: 1, size: 10 }) {
        return request({
            url: '/api/purchaseOrderDetails',
            method: 'get',
            params
        })
    },

    /**
     * 根据进货单 POID 查询明细
     * GET /api/purchaseOrderDetails/order/{poid}
     */
    getPurchaseDetailsByOrderId(poid) {
        return request({
            url: `/api/purchaseOrderDetails/order/${poid}`,
            method: 'get'
        })
    },

    /**
     * 创建进货明细（会自动影响库存）
     * POST /api/purchaseOrderDetails
     */
    createPurchaseDetail(detail) {
        return request({
            url: '/api/purchaseOrderDetails',
            method: 'post',
            data: detail
        })
    },

    /**
     * 更新进货明细
     * PUT /api/purchaseOrderDetails/{id}
     */
    updatePurchaseDetail(id, detail) {
        return request({
            url: `/api/purchaseOrderDetails/${id}`,
            method: 'put',
            data: detail
        })
    },

    /**
     * 删除进货明细
     * DELETE /api/purchaseOrderDetails/{id}
     */
    deletePurchaseDetail(id) {
        return request({
            url: `/api/purchaseOrderDetails/${id}`,
            method: 'delete'
        })
    }
}
