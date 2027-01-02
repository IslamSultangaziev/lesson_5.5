import { Spin, Empty, Alert, Button, InputNumber, Popconfirm } from 'antd'
import { DeleteOutlined, ClearOutlined } from '@ant-design/icons'
import { useCartQuery } from '../model/cart/use-cart-query'
import { useUpdateCartItemMutation } from '../model/cart/use-update-cart-item-mutation'
import { useRemoveCartItemMutation } from '../model/cart/use-remove-cart-item-mutation'
import { useClearCartMutation } from '../model/cart/use-clear-cart-mutation'

export function Cart() {
    const { cart, total, isLoading, isError, error } = useCartQuery()
    const { mutate: updateItem } = useUpdateCartItemMutation()
    const { mutate: removeItem } = useRemoveCartItemMutation()
    const { mutate: clearCart, isPending: isClearing } = useClearCartMutation()

    if (isLoading) {
        return (
            <div style={{ textAlign: 'center', padding: 60 }}>
                <Spin size="large" />
            </div>
        )
    }

    if (isError) {
        return (
            <Alert
                type="error"
                message="Не удалось загрузить корзину"
                description={error?.message}
            />
        )
    }

    if (!cart || cart.length === 0) {
        return <Empty description="Корзина пуста" style={{ padding: 60 }} />
    }

    return (
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 24,
                }}
            >
                <h1>Корзина</h1>
                <Popconfirm
                    title="Очистить корзину?"
                    description="Все товары будут удалены"
                    okText="Да"
                    cancelText="Нет"
                    onConfirm={() => clearCart()}
                >
                    <Button
                        danger
                        icon={<ClearOutlined />}
                        loading={isClearing}
                    >
                        Очистить
                    </Button>
                </Popconfirm>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {cart.map((item) => {
                    const product = item.product ?? item
                    const productId = product._id || product.id || item.productId
                    const price = product.price ?? item.price ?? 0
                    const quantity = item.quantity ?? item.count ?? 1

                    return (
                        <div
                            key={productId}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 16,
                                padding: 16,
                                border: '1px solid #333',
                                borderRadius: 12,
                            }}
                        >
                            <img
                                src={product.image}
                                alt={product.name}
                                style={{
                                    width: 80,
                                    height: 80,
                                    objectFit: 'cover',
                                    borderRadius: 8,
                                }}
                            />

                            <div style={{ flex: 1 }}>
                                <h3 style={{ margin: 0 }}>{product.name}</h3>
                                <p style={{ margin: '4px 0 0', color: '#888' }}>
                                    {price.toLocaleString('ru-RU')} ₽
                                </p>
                            </div>

                            <InputNumber
                                min={1}
                                value={quantity}
                                onChange={(value) => {
                                    if (value && value >= 1 && productId) {
                                        updateItem({
                                            productId,
                                            quantity: value,
                                        })
                                    }
                                }}
                            />

                            <div
                                style={{
                                    fontWeight: 700,
                                    minWidth: 100,
                                    textAlign: 'right',
                                }}
                            >
                                {(price * quantity).toLocaleString('ru-RU')} ₽
                            </div>

                            <Popconfirm
                                title="Удалить товар из корзины?"
                                okText="Да"
                                cancelText="Нет"
                                onConfirm={() => {
                                    if (productId) removeItem(productId)
                                }}
                            >
                                <Button
                                    danger
                                    type="text"
                                    icon={<DeleteOutlined />}
                                />
                            </Popconfirm>
                        </div>
                    )
                })}
            </div>

            <div
                style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'center',
                    gap: 24,
                    marginTop: 24,
                    paddingTop: 24,
                    borderTop: '1px solid #333',
                }}
            >
                <span style={{ fontSize: 18 }}>Итого:</span>
                <span
                    style={{
                        fontSize: 28,
                        fontWeight: 800,
                        color: '#f5a623',
                    }}
                >
                    {(total ?? 0).toLocaleString('ru-RU')} ₽
                </span>
            </div>
        </div>
    )
}