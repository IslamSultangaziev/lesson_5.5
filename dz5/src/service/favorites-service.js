import { $authApi } from '../api/http.js'

export const favoritesService = {
    baseKey: ['favorites'],

    async getAll() {
        const { data } = await $authApi.get('/favorites')
        return data
    },

    async add(productId) {
        const { data } = await $authApi.post(`/favorites/${productId}`)
        return data
    },

    async remove(productId) {
        const { data } = await $authApi.delete(`/favorites/${productId}`)
        return data
    },
}