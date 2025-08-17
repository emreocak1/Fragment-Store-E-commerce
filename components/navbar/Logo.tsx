import React from 'react'
import { Button } from '../ui/button'
import Link from 'next/link'

const Logo = () => {
  return (
    <Button asChild>
      <Link href='/'>
        Fragment Store
      </Link>
    </Button>
  )
}

export default Logo