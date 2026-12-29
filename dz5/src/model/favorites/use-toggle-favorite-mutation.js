import { useMutation, useQueryClient } from '@tanstack/react-query'
import { favoritesService } from '../../service/favorites-service'
import { AxiosError } from 'axios'

export function useToggleFavoriteMutation() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({ productId, isFavorite }) => {
            if (isFavorite) {
                return favoritesService.remove(productId)
            }
            return favoritesService.add(productId)
        },

        onSuccess: () => {

            queryClient.invalidateQueries({ queryKey: ['favorites'] })
            queryClient.invalidateQueries({ queryKey: ['products'] })
        },

        onError: (error) => {
            if (error instanceof AxiosError && error.response?.status === 401) {
                alert('Пожалуйста, войдите в систему или зарегистрируйтесь')
                return
            }
            alert(error?.response?.data?.message || 'Не удалось обновить избранное')
        },
    })
}