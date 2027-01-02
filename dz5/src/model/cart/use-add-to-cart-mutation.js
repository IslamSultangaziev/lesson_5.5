import { useMutation, useQueryClient } from '@tanstack/react-query'
import { cartService } from '../../service/cart-service'
import { AxiosError } from 'axios'

export function useAddToCartMutation() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ productId, quantity = 1 }) =>
            cartService.addItem(productId, quantity),

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] })
            queryClient.invalidateQueries({ queryKey: ['products'] })
        },

        onError: (error) => {
            if (error instanceof AxiosError && error.response?.status === 401) {
                alert('Пожалуйста, войдите в систему или зарегистрируйтесь')
                return
            }
            alert(error?.response?.data?.message || 'Не удалось добавить в корзину')
        },
    })
}