import React from 'react'
import * as Label from '@radix-ui/react-label'

export default function FormField({
  label,
  name,
  value,
  onChange,
  type = 'text',
  error,
  placeholder,
  required = false,
  widthClass = 'w-full'
}) {
  const id = name.replace(/\./g, '-')
  const inputClass = `mt-1 block ${widthClass} h-11 rounded-lg px-3 py-2 shadow-sm border transition-colors text-sm ${error ? 'border-red-300 focus:ring-red-200 focus:border-red-300' : 'border-slate-200 focus:ring-blue-100 focus:border-blue-300'} bg-white placeholder:text-slate-400`
  return (
    <div className="form-group">
      <Label.Root htmlFor={id} className="form-label">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </Label.Root>
      <input
        id={id}
        name={name}
        type={type}
        value={value || ''}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={inputClass}
      />
      {error && <div className="form-error">{error}</div>}
    </div>
  )
}