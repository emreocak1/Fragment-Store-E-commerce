import React from 'react'
import { Card, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { formatCurrency } from '@/utils/formatPrice'
import { createOrderAction } from '@/utils/actions'
import FormContainer from '../form/FormContainer'
import { SubmitButton } from '../form/Buttons'
import { Cart } from '@prisma/client'


const CartTotals = ({cart}:{cart:Cart}) => {
  const {cartTotal,shipping,tax,orderTotal} = cart

  return (
    <div>
      <Card className='p-8'>
        <CartTotalRow label='Subtotal' amount={cartTotal}/>
        <CartTotalRow label='Shipping' amount={shipping}/>
        <CartTotalRow label='Tax' amount={tax}/>
        <CardTitle className='mt-4'>
          <CartTotalRow label='Order Total' amount={orderTotal} lastrow/>
        </CardTitle>
      </Card>
      <FormContainer action={createOrderAction}>
        <SubmitButton text='Place Order' className='w-full mt-6'/>
      </FormContainer>
    </div>
  )
}

const CartTotalRow = ({label,amount,lastrow}:{label:string,amount:number,lastrow?:boolean}) => {
  return <>
    <p className="flex justify-between text-sm">
      <span>{label}</span>
      <span>{formatCurrency(amount)}</span>
    </p>
    {lastrow ? null:<Separator/>}
  </>
}

export default CartTotals