import { $mainApi } from '../api/http.js'

export const productsService = {
    baseKey: ['products'],

    async getAll(filters = {}) {
        const { search, category, minPrice, maxPrice } = filters

        const params = {}
        if (search) params.search = search
        if (category && category !== 'all') params.category = category
        if (minPrice !== undefined && minPrice !== '')
            params.minPrice = minPrice
        if (maxPrice !== undefined && maxPrice !== '')
            params.maxPrice = maxPrice

        const { data } = await $mainApi.get('/products', { params })
        return data?.data ?? data
    },

    async getById(id) {
        const { data } = await $mainApi.get(`/products/${id}`)
        return data?.data ?? data
    },
}