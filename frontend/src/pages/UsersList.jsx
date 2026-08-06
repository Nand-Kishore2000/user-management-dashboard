import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Users as UsersIcon, Filter } from 'lucide-react'
import userService from '../services/userService'
import LoadingSpinner from '../components/LoadingSpinner'
import Button from '../components/Button'
import Card from '../components/Card'
import UserTable, { UserCards } from '../components/UserTable'
import { useToast } from '../components/Toast'
import ConfirmDialog from '../components/ConfirmDialog'

export default function UsersList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const { addToast } = useToast()

  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      try {
        const items = await userService.getAll()
        if (mounted) setUsers(items)
      } catch (err) {
        console.error('Failed to load users', err)
        addToast('Failed to load users', 'error')
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => (mounted = false)
  }, [addToast])

  const handleDelete = async (user) => {
    setDeleteTarget(user)
    setDeleteOpen(true)
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await userService.delete(deleteTarget._id)
      setUsers(prev => prev.filter(x => x._id !== deleteTarget._id))
      addToast(`Deleted ${deleteTarget.name}`, 'success')
      setDeleteOpen(false)
      setDeleteTarget(null)
    } catch (err) {
      console.error('Delete failed', err)
      addToast('Failed to delete user', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const filteredUsers = users.filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase()) ||
    u.company?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Users</h1>
          <p>Manage all users from a clean dashboard.</p>
        </div>
        <Button asChild>
          <Link to="/users/new">
            <Plus className="w-4 h-4" />
            New User
          </Link>
        </Button>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-icon blue">
            <UsersIcon className="w-5 h-5" />
          </div>
          <div>
            <div className="stat-value">{users.length}</div>
            <div className="stat-label">Total Users</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">
            <Filter className="w-5 h-5" />
          </div>
          <div>
            <div className="stat-value">{filteredUsers.length}</div>
            <div className="stat-label">Filtered Results</div>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search users by name, email, or company..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <LoadingSpinner size={8} />
        </div>
      ) : users.length === 0 && !search ? (
        <Card>
          <div className="empty-state">
            <div className="empty-state-icon">
              <UsersIcon className="w-6 h-6 text-slate-400" />
            </div>
            <div className="empty-state-title">No users yet</div>
            <div className="empty-state-desc">Create your first user to get started.</div>
            <Button asChild>
              <Link to="/users/new">Create User</Link>
            </Button>
          </div>
        </Card>
      ) : (
        <>
          <UserTable users={filteredUsers} onDelete={handleDelete} />
          <UserCards users={filteredUsers} onDelete={handleDelete} />
        </>
      )}

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete User"
        description={`Are you sure you want to delete ${deleteTarget?.name}? This action cannot be undone.`}
        onConfirm={confirmDelete}
        loading={deleting}
      />
    </div>
  )
}