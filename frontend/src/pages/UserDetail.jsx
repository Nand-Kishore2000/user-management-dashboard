import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import * as Avatar from '@radix-ui/react-avatar'
import { ArrowLeft, Edit, Mail, Phone, Building, MapPin, Calendar } from 'lucide-react'
import userService from '../services/userService'
import LoadingSpinner from '../components/LoadingSpinner'
import Button from '../components/Button'
import Card from '../components/Card'

export default function UserDetail() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      try {
        const u = await userService.getById(id)
        if (mounted) setUser(u)
      } catch (err) {
        console.error('Failed to load user', err)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => (mounted = false)
  }, [id])

  if (loading) {
    return (
      <div className="p-4 flex items-center justify-center py-12">
        <LoadingSpinner size={10} />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="p-4 text-center">
        <h1 className="text-2xl font-semibold mb-2">User not found</h1>
        <Link to="/" className="text-blue-600">Back to Users</Link>
      </div>
    )
  }

  const infoRows = [
    { icon: Mail, label: 'Email', value: user.email, color: 'blue' },
    { icon: Phone, label: 'Phone', value: user.phone || '—', color: 'green' },
    { icon: Building, label: 'Company', value: user.company || '—', color: 'amber' },
    { icon: Calendar, label: 'Created', value: new Date(user.createdAt).toLocaleString(), color: 'blue' }
  ]

  return (
    <div>
      <div className="page-header">
        <div className="flex items-center gap-4">
          <Avatar.Root className="inline-flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-100 text-blue-700 text-xl font-bold">
            <Avatar.Fallback delayMs={600}>{user.name?.[0] ?? 'U'}</Avatar.Fallback>
          </Avatar.Root>
          <div>
            <h1>{user.name}</h1>
            <p className="text-sm text-slate-500">User profile details</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild>
            <Link to={`/users/${user._id}/edit`}>
              <Edit className="w-4 h-4" />
              Edit
            </Link>
          </Button>
          <Button asChild variant="secondary">
            <Link to="/">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <Card className="p-6">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">Contact Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {infoRows.map(row => {
                const Icon = row.icon
                return (
                  <div key={row.label}>
                    <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                      <Icon className="w-4 h-4" />
                      {row.label}
                    </div>
                    <div className="font-medium text-slate-800">{row.value}</div>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>

        <div>
          <Card className="p-6">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-4">Address</h3>
            <div className="flex items-start gap-2 text-sm text-slate-600">
              <MapPin className="w-4 h-4 mt-0.5 text-slate-400 flex-shrink-0" />
              <div>
                <div>{user.address?.street || '—'}</div>
                <div>{user.address?.city || '—'}{user.address?.zipcode ? `, ${user.address.zipcode}` : ''}</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}