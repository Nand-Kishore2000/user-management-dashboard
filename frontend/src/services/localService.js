const STORAGE_KEY = 'ums_users_v1'

const seed = () => [
  {
    _id: 'u1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    phone: '555-1234',
    company: 'Example Co',
    address: { street: '123 Main St', city: 'Townsville', zipcode: '12345', geo: { lat: '', lng: '' } }
  },
  {
    _id: 'u2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    phone: '555-5678',
    company: 'Acme Ltd',
    address: { street: '456 Oak Ave', city: 'Villageton', zipcode: '67890', geo: { lat: '', lng: '' } }
  }
]

const read = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const s = seed()
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s))
      return s
    }
    return JSON.parse(raw)
  } catch (e) {
    return []
  }
}

const write = (arr) => localStorage.setItem(STORAGE_KEY, JSON.stringify(arr))

export default {
  getAll() {
    return read()
  },
  getById(id) {
    return read().find(u => u._id === id) || null
  },
  create(payload) {
    const arr = read()
    const newItem = { ...payload, _id: `u${Date.now()}` }
    arr.unshift(newItem)
    write(arr)
    return newItem
  },
  update(id, payload) {
    const arr = read()
    const idx = arr.findIndex(u => u._id === id)
    if (idx === -1) return null
    arr[idx] = { ...arr[idx], ...payload }
    write(arr)
    return arr[idx]
  },
  delete(id) {
    const arr = read().filter(u => u._id !== id)
    write(arr)
  },
  clear() {
    localStorage.removeItem(STORAGE_KEY)
  }
}
