import axios from 'axios'

const uri = 'https://dummyjson.com/users'

export const getAllUsersFetch = async () => {
  const response = await fetch(uri)
  const data = await response.json()
  return data
}

export const getAllUsersAxios = async () => {
  const response = await axios.get(uri)
  return response.data
}