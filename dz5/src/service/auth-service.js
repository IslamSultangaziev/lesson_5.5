import { $mainApi } from '../api/http.js'

export const authService = {
    async login(loginData) {
        const { data } = await $mainApi.post('/auth/sign-in', loginData)
        return data
    },

    async register(registerData) {
        const { data } = await $mainApi.post('/auth/sign-up', registerData)
        return data
    },

    async logout() {
        await $mainApi.post('/auth/logout')
    },
}