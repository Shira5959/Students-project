import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { addUserAxios } from '../../services/userApi.services'

export default function AddUser() {
  const [message, setMessage] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      age: '',
    },
  })

  const onSubmit = async (data) => {
    const newUser = {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      age: data.age,
    }

    try {
      const user = await addUserAxios(newUser)
      console.log(user)
      setMessage(`המשתמש ${user.firstName} ${user.lastName} נוסף בהצלחה (מזהה: ${user.id})`)
      reset()
    } catch (err) {
      setMessage(`שגיאה: ${err.message}`)
    }
  }

  return (
    <>
      <h2>הוספת משתמש</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="firstName">שם פרטי</label>
        <input
          type="text"
          id="firstName"
          {...register('firstName', {
            required: 'שם פרטי הוא שדה חובה',
            minLength: { value: 2, message: 'מינימום 2 תווים' },
          })}
        />
        <p>{errors.firstName?.message}</p>

        <label htmlFor="lastName">שם משפחה</label>
        <input
          type="text"
          id="lastName"
          {...register('lastName', {
            required: 'שם משפחה הוא שדה חובה',
          })}
        />
        <p>{errors.lastName?.message}</p>

        <label htmlFor="email">אימייל</label>
        <input
          type="email"
          id="email"
          {...register('email', {
            required: 'אימייל הוא שדה חובה',
            pattern: { value: /^\S+@\S+\.\S+$/, message: 'כתובת אימייל לא תקינה' },
          })}
        />
        <p>{errors.email?.message}</p>

        <label htmlFor="age">גיל</label>
        <input
          type="number"
          id="age"
          {...register('age', {
            required: 'גיל הוא שדה חובה',
            valueAsNumber: true,
            min: { value: 1, message: 'הגיל חייב להיות חיובי' },
          })}
        />
        <p>{errors.age?.message}</p>

        <button type="submit">הוספת משתמש</button>
      </form>

      {message && <p>{message}</p>}
    </>
  )
}