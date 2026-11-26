import { useState, useEffect } from 'react'
import { getAllUsersAxios } from '../services/userApi.services'
import UserCard from '../components/users/UserCard'
import AddUser from '../components/users/AddUser'


function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getAllUsersAxios()
      .then((data) => setUsers(data.users))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>טוען משתמשים...</p>
  if (error) return <p>שגיאה: {error}</p>

  return (
    <>
      <h2 className="page-title">משתמשים</h2>
      <div className="grid">
        {users.map((u) => (
          <UserCard key={u.id} user={u} />
        ))}
      </div>

      <AddUser />
    </>
  )
}

export default Users