import axios from 'axios'

const uri = 'https://dummyjson.com/users'

// GET: להביא את כל המשתמשים
export const getAllUsersFetch = async () => {
  const response = await fetch(uri)
  const data = await response.json()
  return data
}

export const getAllUsersAxios = async () => {
  const response = await axios.get(uri)
  return response.data
}

// POST: להוסיף משתמש
export const addUserFetch = async (userObj) => {
  const response = await fetch(`${uri}/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userObj),
  })
  const data = await response.json()
  return data
}

export const addUserAxios = async (userObj) => {
  const response = await axios.post(`${uri}/add`, userObj)
  return response.data
}