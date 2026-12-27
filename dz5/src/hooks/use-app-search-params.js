import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

export function useAppSearchParams() {
    const [params, setParams] = useSearchParams()

    const search = params.get('search') ?? ''
    const category = params.get('category') ?? ''
    const minPrice = params.get('minPrice') ?? ''
    const maxPrice = params.get('maxPrice') ?? ''

    const get = useCallback((key) => params.get(key), [params])

    const set = useCallback(
        (key, value) => {
            setParams(
                (prev) => {
                    const next = new URLSearchParams(prev)
                    if (value === '' || value === null || value === undefined) {
                        next.delete(key)
                    } else {
                        next.set(key, String(value))
                    }
                    return next
                },
                { replace: true },
            )
        },
        [setParams],
    )

    const remove = useCallback(
        (key) => {
            setParams(
                (prev) => {
                    const next = new URLSearchParams(prev)
                    next.delete(key)
                    return next
                },
                { replace: true },
            )
        },
        [setParams],
    )

    return useMemo(
        () => ({
            get, set, remove,
            search, category, minPrice, maxPrice,
            params,
        }),
        [get, set, remove, search, category, minPrice, maxPrice, params],
    )
}