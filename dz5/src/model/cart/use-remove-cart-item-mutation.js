import { useMutation, useQueryClient } from '@tanstack/react-query'
import { cartService } from '../../service/cart-service'

export function useRemoveCartItemMutation() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (productId) => cartService.removeItem(productId),

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] })
        },

        onError: (error) => {
            console.error('Remove error:', error)
        },
    })
}