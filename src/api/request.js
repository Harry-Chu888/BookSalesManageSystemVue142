import axios from 'axios'

const request = axios.create({
    baseURL: 'http://localhost:8080', // SpringBoot 地址
    timeout: 10000
})

// 请求拦截器
request.interceptors.request.use(
    config => {
        // 这里可以加 token
        // config.headers.Authorization = 'Bearer xxx'
        return config
    },
    error => Promise.reject(error)
)

// 响应拦截器
request.interceptors.response.use(
    response => {
        const res = response.data
        if (res.success === false) {
            return Promise.reject(new Error(res.message || '请求失败'))
        }
        return res
    },
    error => Promise.reject(error)
)

export default request
