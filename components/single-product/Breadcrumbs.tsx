import React from 'react'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'


const Breadcrumbs = ({name}:{name:string}) => {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href='/' className='capitalize text-lg'>Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator className='mt-1'/>
        <BreadcrumbItem>
          <BreadcrumbLink href='/products' className='capitalize text-lg'>Products</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator className='mt-1'/>
        <BreadcrumbItem>
          <BreadcrumbPage className='capitalize text-lg'>{name}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export default Breadcrumbs