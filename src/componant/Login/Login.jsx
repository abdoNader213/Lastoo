import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z as Zod } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const baseUrl = 'https://linked-posts.routemisr.com'

const Schema = Zod.object({
  email: Zod.string()
  .nonempty('Email is required')
  .regex(
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    'Invalid email format'
  ),
  password: Zod.string().nonempty('Password is required'),
})

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(Schema),
  })

  const navg = useNavigate()
  const [serverError, setServerError] = useState('')
  const [serverSuccess, setServerSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (data) => {
    setServerError('')
    setServerSuccess('')
    setLoading(true)

    try {
      const response = await axios.post(`${baseUrl}/users/signin`, data, {
        headers: { 'Content-Type': 'application/json' },
      })

      const token = response?.data?.token
      if (token) {
        localStorage.setItem('token', token)
        setServerSuccess('Logged in successfully')
        setTimeout(() => navg('/'), 1000)
      }
    } catch (error) {
      setServerError(
        error?.response?.data?.message || 'Login failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-5 bg-white rounded-lg shadow dark:bg-gray-800">
        <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white mb-6">
          Login to your account
        </h1>

        {serverError && (
          <div className="mb-4 p-3 text-sm text-red-800 rounded-lg bg-red-100 dark:bg-red-200 dark:text-red-800">
            {serverError}
          </div>
        )}
        {serverSuccess && (
          <div className="mb-4 p-3 text-sm text-green-800 rounded-lg bg-green-100 dark:bg-green-200 dark:text-green-900">
            {serverSuccess}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleSubmit(handleLogin)}>
          <div>
            <label
              htmlFor="email"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="name@example.com"
              {...register('email')}
            />
            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="••••••••"
              className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-blue-600 focus:border-blue-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              {...register('password')}
            />
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default Login

