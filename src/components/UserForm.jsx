import { useState, useEffect } from 'react'
import Spinner from './Spinner.jsx'

export default function UserForm({ isOpen, user, onSave, onCancel, isLoading }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState([])

  useEffect(() => {
    if (isOpen) {
      setName(user?.name ?? '')
      setEmail(user?.email ?? '')
      setErrors([])
    }
  }, [isOpen, user])

  useEffect(() => {
    if (!isOpen || isLoading) return
    function onKeyDown(e) {
      if (e.key === 'Escape') onCancel()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen, isLoading, onCancel])

  const isEditing = !!user

  async function handleSubmit(e) {
    e.preventDefault()
    setErrors([])
    try {
      await onSave({ name: name.trim(), email: email.trim() })
    } catch (err) {
      setErrors(err.message.split('\n').filter(Boolean))
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" role="dialog" aria-modal="true" aria-labelledby="user-form-title">
      <div className="absolute inset-0 bg-black/40" onClick={!isLoading ? onCancel : undefined} />
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md mx-4 p-6">
        <h2 id="user-form-title" className="text-xl font-semibold text-gray-800 mb-5">
          {isEditing ? 'Editar Usuário' : 'Novo Usuário'}
        </h2>

        {errors.length > 0 && (
          <ul className="mb-4 bg-red-50 border border-red-200 rounded-lg p-3 space-y-1">
            {errors.map((msg) => (
              <li key={msg} className="text-sm text-red-600">{msg}</li>
            ))}
          </ul>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="user-name" className="block text-sm font-medium text-gray-700 mb-1">
              Nome
            </label>
            <input
              id="user-name"
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Ex: João Silva"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-400"
              disabled={isLoading}
              required
            />
          </div>

          <div>
            <label htmlFor="user-email" className="block text-sm font-medium text-gray-700 mb-1">
              E-mail
            </label>
            <input
              id="user-email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Ex: joao@email.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-400"
              disabled={isLoading}
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              disabled={isLoading}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50 cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50 flex items-center gap-2 cursor-pointer"
            >
              {isLoading && <Spinner />}
              {isEditing ? 'Salvar' : 'Criar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}


