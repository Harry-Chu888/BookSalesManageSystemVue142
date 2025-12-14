/**
 * 通用工具函数
 */

/**
 * 判断是否为空（null / undefined / 空字符串）
 */
export function isEmpty(val) {
    return val === null || val === undefined || val === ''
}

/**
 * 深拷贝对象（适合表单编辑）
 */
export function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj))
}

/**
 * 将数组转为 Map（常用于 ID → Name 映射）
 */
export function arrayToMap(arr, key = 'id') {
    const map = {}
    if (!Array.isArray(arr)) return map

    arr.forEach(item => {
        map[item[key]] = item
    })
    return map
}

/**
 * 金额格式化（保留两位小数）
 */
export function formatMoney(value) {
    if (value === null || value === undefined) return '0.00'
    return Number(value).toFixed(2)
}
