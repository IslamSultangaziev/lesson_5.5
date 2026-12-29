import { Spin, Empty, Alert } from 'antd'
import { AppFilters } from '../components/App-Filters/App-Filters'
import { ProductCard } from '../components/Product_Card/Product_Card'
import { useProductsQuery } from '../model/products/use-products-query'

export function Catalog() {
    const { products, isLoading, isError, error } = useProductsQuery()

    return (
        <div>
            <h1>Catalog</h1>
            <AppFilters />

            {isLoading && <Spin size="large" />}

            {isError && (
                <Alert
                    type="error"
                    message="Ошибка загрузки"
                    description={error?.message}
                />
            )}

            {!isLoading && !isError && products.length === 0 && (
                <Empty description="Ничего не найдено" />
            )}

            {!isLoading && !isError && products.length > 0 && (
                <div
                    style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 20,
                    }}
                >
                    {products.map((item) => (
                        <ProductCard
                            key={item._id || item.id}
                            name={item.name}
                            description={item.description}
                            image={item.image}
                            loading={isLoading}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}