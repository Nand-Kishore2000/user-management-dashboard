import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Save, User, MapPin } from 'lucide-react'
import FormField from '../components/FormField'
import userService from '../services/userService'
import LoadingSpinner from '../components/LoadingSpinner'
import Button from '../components/Button'
import Card from '../components/Card'
import { useToast } from '../components/Toast'

const validateEmail = (email) => /\S+@\S+\.\S+/.test(email)

export default function UserForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToast } = useToast()
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    address: { street: '', city: '', zipcode: '', geo: { lat: '', lng: '' } }
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (id) {
      ;(async () => {
        setLoading(true)
        try {
          const u = await userService.getById(id)
          if (u) setForm(u)
        } catch (err) {
          console.error('Failed to load user', err)
          addToast('Failed to load user', 'error')
        } finally {
          setLoading(false)
        }
      })()
    }
  }, [id, addToast])

  const onChange = (e) => {
    const { name, value } = e.target
    if (name.startsWith('address.')) {
      const key = name.split('.')[1]
      setForm(prev => ({ ...prev, address: { ...prev.address, [key]: value } }))
    } else {
      setForm(prev => ({ ...prev, [name]: value }))
    }
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!validateEmail(form.email)) errs.email = 'Email is invalid'
    return errs
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const val = validate()
    setErrors(val)
    if (Object.keys(val).length > 0) return

    setSaving(true)
    try {
      if (id) await userService.update(id, form)
      else await userService.create(form)
      addToast(id ? 'User updated successfully' : 'User created successfully', 'success')
      navigate('/')
    } catch (err) {
      console.error('Save failed', err)
      addToast('Failed to save user', 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>{id ? 'Edit User' : 'Create User'}</h1>
          <p>{id ? 'Update user information' : 'Add a new user to the system'}</p>
        </div>
      </div>

      <Card className="p-0 overflow-hidden">
        <form onSubmit={onSubmit}>
          {loading ? (
            <div className="py-8 flex items-center justify-center">
              <LoadingSpinner size={10} />
            </div>
          ) : (
            <div className="p-6 max-w-2xl mx-auto">
              <div className="form-card mb-5">
                <div className="form-card-header">
                  <User className="w-3.5 h-3.5" />
                  <h3>Profile Information</h3>
                </div>
                <div className="form-grid">
                  <FormField label="Full Name" name="name" value={form.name} onChange={onChange} error={errors.name} placeholder="Enter full name" required />
                  <FormField label="Email Address" name="email" type="email" value={form.email} onChange={onChange} error={errors.email} placeholder="user@example.com" required />
                  <FormField label="Phone" name="phone" type="tel" value={form.phone} onChange={onChange} placeholder="+1 (555) 000-0000" />
                  <FormField label="Company" name="company" value={form.company} onChange={onChange} placeholder="Company name" />
                </div>
              </div>

              <div className="form-card mb-5">
                <div className="form-card-header">
                  <MapPin className="w-3.5 h-3.5" />
                  <h3>Address</h3>
                </div>
                <div className="form-grid">
                  <FormField label="Street" name="address.street" value={form.address.street} onChange={onChange} placeholder="Street address" />
                  <FormField label="City" name="address.city" value={form.address.city} onChange={onChange} placeholder="City" />
                  <FormField label="Zipcode" name="address.zipcode" value={form.address.zipcode} onChange={onChange} placeholder="Postal code" />
                </div>
              </div>

              <div className="form-actions">
                <Button type="submit" disabled={saving} size="lg">
                  <Save className="w-4 h-4" />
                  {saving ? 'Saving...' : 'Save User'}
                </Button>
                <Button variant="ghost" type="button" onClick={() => navigate(-1)} size="lg">
                  <ArrowLeft className="w-4 h-4" />
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </form>
      </Card>
    </div>
  )
}