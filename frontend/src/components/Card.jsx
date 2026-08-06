import React from 'react'
import { Slot } from '@radix-ui/react-slot'

export default function Card({ asChild = false, className = '', children, ...props }) {
  const Comp = asChild ? Slot : 'div'
  return (
    <Comp
      className={`rounded-3xl bg-white border border-slate-200 shadow-sm transition-shadow duration-200 ${className}`}
      {...props}
    >
      {children}
    </Comp>
  )
}
