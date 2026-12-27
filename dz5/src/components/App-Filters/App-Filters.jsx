import { Input, InputNumber, Select, Space } from 'antd'
import { useCategoriesQuery } from '../../model/categories/use-category-query'
import { useAppSearchParams } from '../../hooks/use-app-search-params'

export function AppFilters() {
    const { categories = [] } = useCategoriesQuery()
    const { search, category, minPrice, maxPrice, set } = useAppSearchParams()

    const newCateg = [
        { value: 'all', label: 'Все категории' },
        ...categories.map((item) => ({
            value: item._id,
            label: item.name,
        })),
    ]

    return (
        <Space wrap size="middle" style={{ marginBottom: 24 }}>
            <Input
                placeholder="Поиск по названию..."
                value={search}
                onChange={(e) => set('search', e.target.value)}
                allowClear
                style={{ width: 260 }}
            />

            <Select
                value={category || 'all'}
                style={{ width: 200 }}
                onChange={(value) =>
                    set('category', value === 'all' ? '' : value)
                }
                options={newCateg}
            />

            <InputNumber
                placeholder="Цена от"
                value={minPrice === '' ? null : Number(minPrice)}
                onChange={(value) => set('minPrice', value ?? '')}
                min={0}
                style={{ width: 130 }}
            />

            <InputNumber
                placeholder="Цена до"
                value={maxPrice === '' ? null : Number(maxPrice)}
                onChange={(value) => set('maxPrice', value ?? '')}
                min={0}
                style={{ width: 130 }}
            />
        </Space>
    )
}