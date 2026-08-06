import React, { createContext, useContext, useState, useCallback } from 'react'
import * as ToastPrimitives from '@radix-ui/react-toast'
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react'

const ToastContext = createContext(null)

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'info', duration = 4000) => {
    const id = Date.now() + Math.random()
    setToasts(prev => [...prev, { id, message, type }])
    if (duration > 0) {
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id))
      }, duration)
    }
    return id
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-600" />,
    error: <AlertCircle className="w-5 h-5 text-red-600" />,
    info: <Info className="w-5 h-5 text-blue-600" />
  }

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <ToastPrimitives.Provider>
        <ToastPrimitives.Viewport className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none" />
        {toasts.map(t => (
          <ToastPrimitives.Root
            key={t.id}
            open={true}
            onOpenChange={(open) => { if (!open) removeToast(t.id) }}
            className="pointer-events-auto flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-lg shadow-lg min-w-[280px] max-w-[420px] toast"
          >
            <div className="flex-shrink-0">{icons[t.type] || icons.info}</div>
            <div className="flex-1 text-sm text-slate-700">{t.message}</div>
            <ToastPrimitives.Close
              onClick={() => removeToast(t.id)}
              className="flex-shrink-0 p-0.5 text-slate-400 hover:text-slate-600 rounded"
            >
              <X className="w-4 h-4" />
            </ToastPrimitives.Close>
          </ToastPrimitives.Root>
        ))}
      </ToastPrimitives.Provider>
    </ToastContext.Provider>
  )
}

function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}

export { ToastProvider, useToast }