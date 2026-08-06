import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import UsersList from './pages/UsersList'
import UserDetail from './pages/UserDetail'
import UserForm from './pages/UserForm'
import Layout from './components/Layout'
import { ToastProvider } from './components/Toast'

export default function App() {
  return (
    <ToastProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<UsersList />} />
          <Route path="/users/new" element={<UserForm />} />
          <Route path="/users/:id" element={<UserDetail />} />
          <Route path="/users/:id/edit" element={<UserForm />} />
        </Routes>
      </Layout>
    </ToastProvider>
  )
}