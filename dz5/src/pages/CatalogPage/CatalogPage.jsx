import { Spin, Empty, Alert } from 'antd'
import { AppFilters } from '../../components/Filters/AppFilters'
import { ProductCard } from '../../components/Product_Card/Product_Card'
import { useProductsQuery } from '../../model/products/use-products-query'

export function CatalogPage() {
    const { data, isLoading, isError, error } = useProductsQuery()

    return (
        <div>
            <AppFilters />

            {isLoading && (
                <div style={{ textAlign: 'center', padding: 40 }}>
                    <Spin size="large" />
                </div>
            )}

            {isError && (
                <Alert
                    type="error"
                    message="Ошибка загрузки"
                    description={error?.message}
                />
            )}

            {!isLoading && !isError && data && data.length === 0 && (
                <Empty description="Ничего не найдено" />
            )}

            {!isLoading && !isError && data && data.length > 0 && (
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns:
                            'repeat(auto-fill, minmax(240px, 1fr))',
                        gap: 16,
                    }}
                >
                    {data.map((product) => (
                        <ProductCard
                            key={product._id}
                            name={product.name}
                            description={product.description}
                            image={product.image}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}