import { cn } from '@/lib/utils'
import React from 'react'

const EmptyList = ({heading = 'This place is so empty',className}:{heading?:string,className?:string}) => {
  return (
    <h2 className={cn('text-xl',className)}>{heading}</h2>
  )
}

export default EmptyList