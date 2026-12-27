import { useQuery } from '@tanstack/react-query'
import { productsService } from '../../service/product-service'
import { useAppSearchParams } from '../../hooks/use-app-search-params'

export function useProductsQuery() {
    const { search, category, minPrice, maxPrice } = useAppSearchParams()

    const filters = {
        search: search.trim() || undefined,
        category: category === 'all' || !category ? undefined : category,
        minPrice: minPrice !== '' ? Number(minPrice) : undefined,
        maxPrice: maxPrice !== '' ? Number(maxPrice) : undefined,
    }

    return useQuery({
        queryKey: ['products', 'list', filters],
        queryFn: () => productsService.getAll(filters),
    })
}