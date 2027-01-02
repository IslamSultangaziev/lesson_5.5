import { Button, Modal } from 'antd'
import { ShoppingCartOutlined } from '@ant-design/icons'
import { useSession } from '../../hooks/use-session'
import { useAddToCartMutation } from '../../model/cart/use-add-to-cart-mutation'

export function AddToCartButton({ productId, disabled }) {
    const isAuthenticate = useSession((state) => state.isAuthenticate)
    const { mutate: addToCart, isPending } = useAddToCartMutation()

    const handleClick = (e) => {
        e.preventDefault()
        e.stopPropagation()

        if (!isAuthenticate) {
            Modal.confirm({
                title: 'Требуется авторизация',
                content: 'Пожалуйста, войдите в систему или зарегистрируйтесь',
                okText: 'Войти',
                cancelText: 'Отмена',
                onOk: () => {
                    window.location.href = '/auth'
                },
            })
            return
        }

        addToCart({ productId })
    }

    return (
        <Button
            type="primary"
            icon={<ShoppingCartOutlined />}
            onClick={handleClick}
            loading={isPending}
            disabled={disabled || isPending}
        >
            В корзину
        </Button>
    )
}