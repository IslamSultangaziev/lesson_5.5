import { Spin, Empty, Alert } from 'antd'
import { AppFilters } from '../components/App-Filters/App-Filters'
import { ProductCard } from '../components/Product_Card/Product_Card'
import { useProductsQuery } from '../model/products/use-products-query'
import { useToggleFavoriteMutation } from '../model/favorites/use-toggle-favorite-mutation'

export function Catalog() {
    const { products, isLoading, isError, error } = useProductsQuery()
    const { mutate: toggleFavorite } = useToggleFavoriteMutation()

    return (
        <div>
            <h1>Catalog</h1>
            <AppFilters />

            {isLoading && <Spin size="large" />}
            {isError && <Alert message={error?.message} type="error" />}

            {!isLoading && !isError && products.length === 0 && (
                <Empty description="Ничего не найдено" />
            )}

            {!isLoading && !isError && products.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
                    {products.map((item) => (
                        <ProductCard
                            key={item._id || item.id}
                            loading={isLoading}
                            name={item.name}
                            description={item.description}
                            image={item.image}
                            productId={item._id || item.id}
                            isFavorite={item.isFavorite}
                            onToggleFavorite={() =>
                                toggleFavorite({
                                    productId: item._id || item.id,
                                    isFavorite: item.isFavorite,
                                })
                            }
                        />
                    ))}
                </div>
            )}
        </div>
    )
}