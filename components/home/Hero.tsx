import React from 'react'
import HeroCarousel from './HeroCarousel'
import { Button } from '../ui/button'
import Link from 'next/link'

const Hero = () => {
  return (
    <section className='grid grid-cols-1 lg:grid-cols-2 gap-24 items-center'>
      <div>
        <h1 className='max-w-2xl font-bold text-4xl tracking-tight sm:text-6xl'>Shop smart. Live better.</h1>
        <p className='mt-8 max-w-xl text-lg leading-8 text-muted-foreground'>Find everything you need in one place — from everyday essentials to unique finds that make life easier and more stylish. With fast delivery, secure checkout, and products you can trust, we make online shopping simple, stress-free, and enjoyable.</p>
        <Button asChild size='lg' className='mt-10'>
          <Link href='/products'>Our Products</Link>
        </Button>
      </div>
      <HeroCarousel />
    </section>
  )
}

export default Hero