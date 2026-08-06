import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import * as Avatar from '@radix-ui/react-avatar'
import { ChevronUp, ChevronDown, MoreHorizontal, Pencil, Trash2, Eye } from 'lucide-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import Button from './Button'

function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

export default function UserTable({ users, onDelete }) {
  const [sortField, setSortField] = useState('name')
  const [sortDir, setSortDir] = useState('asc')

  const sorted = [...users].sort((a, b) => {
    const av = (a[sortField] || '').toLowerCase()
    const bv = (b[sortField] || '').toLowerCase()
    if (av < bv) return sortDir === 'asc' ? -1 : 1
    if (av > bv) return sortDir === 'asc' ? 1 : -1
    return 0
  })

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir(prev => prev === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('asc')
    }
  }

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <ChevronUp className="w-3 h-3 text-slate-300" />
    return sortDir === 'asc'
      ? <ChevronUp className="w-3 h-3 text-blue-600" />
      : <ChevronDown className="w-3 h-3 text-blue-600" />
  }

  if (users.length === 0) {
    return (
      <div className="hidden md:block bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="py-8 text-center text-sm text-slate-500">No users match your search</div>
      </div>
    )
  }

  return (
    <div className="hidden md:block">
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th className="cursor-pointer select-none" onClick={() => handleSort('name')}>
                  <div className="flex items-center gap-1">Name <SortIcon field="name" /></div>
                </th>
                <th className="cursor-pointer select-none" onClick={() => handleSort('email')}>
                  <div className="flex items-center gap-1">Email <SortIcon field="email" /></div>
                </th>
                <th className="cursor-pointer select-none" onClick={() => handleSort('company')}>
                  <div className="flex items-center gap-1">Company <SortIcon field="company" /></div>
                </th>
                <th className="cursor-pointer select-none" onClick={() => handleSort('phone')}>
                  <div className="flex items-center gap-1">Phone <SortIcon field="phone" /></div>
                </th>
                <th>Created</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map(u => (
                <tr key={u._id} className="hover:bg-slate-50/50 transition-colors">
                  <td>
                    <div className="flex items-center gap-3">
                      <Avatar.Root className="inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-50 text-blue-600 text-xs font-semibold">
                        <Avatar.Fallback delayMs={600}>{u.name?.[0] ?? 'U'}</Avatar.Fallback>
                      </Avatar.Root>
                      <span className="font-medium text-slate-800">{u.name}</span>
                    </div>
                  </td>
                  <td className="text-slate-600">{u.email}</td>
                  <td className="text-slate-600">{u.company || '—'}</td>
                  <td className="text-slate-600">{u.phone || '—'}</td>
                  <td className="text-slate-500 text-sm">{formatDate(u.createdAt)}</td>
                  <td>
                    <div className="flex items-center justify-end gap-1">
                      <Link to={`/users/${u._id}`} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-blue-600 transition-colors" title="View">
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link to={`/users/${u._id}/edit`} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-amber-600 transition-colors" title="Edit">
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <button
                        className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors"
                        title="Delete"
                        onClick={() => onDelete?.(u)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export function UserCards({ users, onDelete }) {
  if (users.length === 0) return null

  return (
    <div className="md:hidden grid grid-cols-1 gap-3">
      {users.map(u => (
        <div key={u._id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start gap-3">
            <Avatar.Root className="inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-50 text-blue-600 text-sm font-semibold">
              <Avatar.Fallback delayMs={600}>{u.name?.[0] ?? 'U'}</Avatar.Fallback>
            </Avatar.Root>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-slate-800 truncate">{u.name}</div>
              <div className="text-sm text-slate-500 truncate">{u.email}</div>
              <div className="text-sm text-slate-400 mt-0.5">{u.company || '—'}</div>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <Link to={`/users/${u._id}`} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-blue-600 transition-colors" title="View">
              <Eye className="w-4 h-4" />
            </Link>
            <Link to={`/users/${u._id}/edit`} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-amber-600 transition-colors" title="Edit">
              <Pencil className="w-4 h-4" />
            </Link>
            <button
              className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors"
              title="Delete"
              onClick={() => onDelete?.(u)}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}