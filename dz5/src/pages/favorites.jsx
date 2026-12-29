import { ProductCard } from '../components/Product_Card/Product_Card'
import { useFavoriteQuery } from '../model/favorites/use-favorite-query'
import { useToggleFavoriteMutation } from '../model/favorites/use-toggle-favorite-mutation'

export function Favorites() {
    const { favorites, isLoading } = useFavoriteQuery()
    const { mutate: toggleFavorite } = useToggleFavoriteMutation()

    return (
        <>
            <h1>Favorites</h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
                {favorites?.map((item) => (
                    <ProductCard
                        key={item._id || item.id}
                        loading={isLoading}
                        {...item}
                        isFavorite={true}
                        onToggleFavorite={() =>
                            toggleFavorite({
                                productId: item._id || item.id,
                                isFavorite: true,
                            })
                        }
                    />
                ))}
            </div>
        </>
    )
}