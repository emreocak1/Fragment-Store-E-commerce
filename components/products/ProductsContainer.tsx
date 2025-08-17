import React from 'react'
import ProductsGrid from './ProductsGrid';
import ProductsList from './ProductsList';
import { LuLayoutGrid, LuList } from 'react-icons/lu';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { fetchAllProducts } from '@/utils/actions';
import Link from 'next/link';


const ProductsContainer = async({layout,search}:{layout:string,search:string}) => {
  const products = await fetchAllProducts({search})
  const totalProduct = products.length
  const searchTerm = search ? `&search=${search}`:''

  return (
    <>
      <section>
        <div className="flex justify-between items-center">
          <h4 className="font-medium text-lg">{totalProduct} product{totalProduct>1 && 's'}</h4>
          <div className='flex gap-x-4'>
            <Button variant={layout==='grid' ? 'default':'ghost'} size='icon' asChild>
              <Link href={`/products?layout=grid${searchTerm}`}>
                <LuLayoutGrid/>
              </Link>
            </Button>
            <Button variant={layout==='list' ? 'default':'ghost'} size='icon' asChild>
              <Link href={`/products?layout=list${searchTerm}`}>
                <LuList/>
              </Link>
            </Button>
          </div>
        </div>
        <Separator className='mt-4'/>
      </section>
      <div>
        {totalProduct === 0 ? (
          <h5 className='text-xl mt-16'>No products found...</h5>
        ):(
          layout === 'grid' ? (
            <ProductsGrid featuredProducts={products}/>
            ):(
            <ProductsList products={products}/>
            )
        )}
      </div>
    </>
  )
}

export default ProductsContainer