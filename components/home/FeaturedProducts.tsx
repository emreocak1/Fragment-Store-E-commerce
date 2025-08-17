import React from 'react'
import { fetchFeaturedProducts } from '@/utils/actions'
import EmptyList from '../global/EmptyList'
import SectionTitle from '../global/SectionTitle'
import ProductsGrid from '../products/ProductsGrid'

const FeaturedProducts = async() => {
  const featuredProducts = await fetchFeaturedProducts()
  if(featuredProducts.length === 0) return <EmptyList />

  return (
    <section className='pt-24'>
      <SectionTitle text='Featured Products' />
      <ProductsGrid featuredProducts={featuredProducts} />
    </section>
  )
}

export default FeaturedProducts