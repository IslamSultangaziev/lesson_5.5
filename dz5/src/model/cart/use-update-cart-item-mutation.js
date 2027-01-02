import { useMutation, useQueryClient } from '@tanstack/react-query'
import { cartService } from '../../service/cart-service'

export function useUpdateCartItemMutation() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ productId, quantity }) =>
            cartService.updateItem(productId, quantity),

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] })
        },

        onError: (error) => {
            console.error('Update error:', error)
        },
    })
}