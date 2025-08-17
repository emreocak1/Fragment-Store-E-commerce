import React from 'react'
import Breadcrumbs from '@/components/single-product/Breadcrumbs'
import { fetchSingleProduct, findExistingReview } from '@/utils/actions'
import Image from 'next/image'
import { formatCurrency } from '@/utils/formatPrice'
import FavoriteToggleButton from '@/components/products/FavoriteToggleButton'
import AddToCart from '@/components/single-product/AddToCart'
import ProductRating from '@/components/single-product/ProductRating'
import SubmitReview from '@/components/reviews/SubmitReview'
import ProductReviews from '@/components/reviews/ProductReviews'
import {auth} from '@clerk/nextjs/server'

const SingleProductPage = async({params}:{params:{id:string}}) => {
  const product = await fetchSingleProduct(params.id)
  const {name,image,price,company,description} = product
  const priceOfProduct = formatCurrency(price)
  const {userId} = auth()
  const reviewDoesNotExist = userId && !(await findExistingReview(userId,product.id))

  return (
    <section className=''>
      <Breadcrumbs name={product.name} />
      <div className='mt-6 grid gap-y-8 lg:grid-cols-2 lg:gap-x-16'>
        <div className='relative h-full'>
          <Image src={image} alt={name} fill 
                 sizes='(max-width:768px) 100vw,(max-width:1200px) 50vw, 33vw' 
                 priority className='w-full rounded object-cover'/>
        </div>
        <div>
          <div className='flex gap-x-8 items-center'>
            <h1 className="capitalize text-3xl font-bold">{name}</h1>
            <FavoriteToggleButton productId={params.id} />
          </div>
          <ProductRating productId={params.id} />
          <h4 className="text-xl mt-2">{company}</h4>
          <p className="mt-3 text-md bg-muted inline-block p-2 rounded">{priceOfProduct}</p>
          <p className='mt-8 leading-8 text-muted-foreground'>{description}</p>
          <AddToCart productId={params.id}/>
        </div>
      </div>
      <ProductReviews productId={params.id}/>
      {reviewDoesNotExist && <SubmitReview productId={params.id}/>}
    </section>
  )
}

export default SingleProductPage