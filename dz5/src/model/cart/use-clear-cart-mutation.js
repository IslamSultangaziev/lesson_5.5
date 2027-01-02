import { useMutation, useQueryClient } from '@tanstack/react-query'
import { cartService } from '../../service/cart-service'

export function useClearCartMutation() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: () => cartService.clearCart(),

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['cart'] })
        },

        onError: (error) => {
            console.error('Clear error:', error)
        },
    })
}