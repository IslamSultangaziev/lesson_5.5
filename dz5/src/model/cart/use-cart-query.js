import { useQuery } from '@tanstack/react-query'
import { cartService } from '../../service/cart-service'

export function useCartQuery() {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: cartService.baseKey,
        queryFn: cartService.getCart,
        enabled: Boolean(localStorage.getItem('token')),
    })

    const rawItems =
        data?.items ??
        data?.products ??
        data?.cart?.items ??
        (Array.isArray(data) ? data : [])

    const calculatedTotal = rawItems.reduce((sum, item) => {
        const price = item.product?.price ?? item.price ?? 0
        const qty = item.quantity ?? item.count ?? 1
        return sum + price * qty
    }, 0)

    return {
        cart: rawItems,
        total: data?.total ?? data?.totalPrice ?? calculatedTotal,
        isLoading,
        isError,
        error,
    }
}