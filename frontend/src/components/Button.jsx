import React from 'react'
import { Slot } from '@radix-ui/react-slot'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  asChild = false,
  icon,
  ...props
}) {
  const Comp = asChild ? Slot : 'button'
  const base = 'inline-flex items-center justify-center gap-1.5 font-medium rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed'
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 shadow-sm',
    secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300 focus:ring-slate-300',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 shadow-sm',
    ghost: 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:ring-slate-200',
    outline: 'border border-slate-300 text-slate-700 hover:bg-slate-50 focus:ring-slate-200'
  }
  const sizes = {
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base'
  }
  const cls = `${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`

  return (
    <Comp className={cls} {...props}>
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </Comp>
  )
}