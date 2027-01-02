import { $authApi } from '../api/http.js'

export const cartService = {
    baseKey: ['cart'],

    async getCart() {
        const { data } = await $authApi.get('/cart')
        return data?.data ?? data
    },

    async addItem(productId, quantity = 1) {
        const { data } = await $authApi.post('/cart', { productId, quantity })
        return data?.data ?? data
    },

    async updateItem(productId, quantity) {
        const { data } = await $authApi.patch('/cart', { productId, quantity })
        return data?.data ?? data
    },

    async removeItem(productId) {
        const { data } = await $authApi.delete('/cart', {
            data: { productId },
        })
        return data?.data ?? data
    },

    async clearCart() {
        const { data } = await $authApi.delete('/cart')
        return data?.data ?? data
    },
}