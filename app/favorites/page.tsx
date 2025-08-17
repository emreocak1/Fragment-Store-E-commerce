import SectionTitle from '@/components/global/SectionTitle'
import ProductsGrid from '@/components/products/ProductsGrid'
import { fetchUserFavorites } from '@/utils/actions'
import React from 'react'

const FavoritesPage = async() => {
  const favorites = await fetchUserFavorites()
  if(favorites.length === 0) return <SectionTitle text='There are no favorite products'/>


  return (
    <div>
      <SectionTitle text='Favorite Products'/>
      <ProductsGrid featuredProducts={favorites.map(favorite => favorite.product)}/>
    </div>
  )
}

export default FavoritesPage