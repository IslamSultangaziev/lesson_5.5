import { Card } from 'antd'
import { HeartFilled, HeartOutlined } from '@ant-design/icons'
import { AddToCartButton } from '../AddToCartButton/AddToCartButton'
import styles from './Product_Card.module.css'

export function ProductCard({
    name,
    description,
    image,
    loading,
    isFavorite,
    onToggleFavorite,
    productId,
}) {
    return (
        <Card
            hoverable
            loading={loading}
            variant="borderless"
            className={styles.card}
            cover={
                <div className={styles.cover}>
                    <img draggable={false} alt={name} src={image} />

                    {onToggleFavorite && (
                        <button
                            type="button"
                            className={styles.favoriteBtn}
                            onClick={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                onToggleFavorite()
                            }}
                        >
                            {isFavorite ? (
                                <HeartFilled style={{ color: '#eb2f96' }} />
                            ) : (
                                <HeartOutlined />
                            )}
                        </button>
                    )}
                </div>
            }
        >
            <Card.Meta title={name} description={description} />

            {productId && (
                <div style={{ marginTop: 12 }}>
                    <AddToCartButton productId={productId} />
                </div>
            )}
        </Card>
    )
}