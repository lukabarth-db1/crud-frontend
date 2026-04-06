import { useState, useEffect, useCallback } from 'react'
import { getUsers, createUser, updateUser, deleteUser } from '../api/users.js'
import UserForm from '../components/UserForm.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import Toast from '../components/Toast.jsx'

function formatDate(iso) {
  if (!iso) return '—'
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  }).format(new Date(iso))
}

export default function UsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState(null)

  const [formOpen, setFormOpen] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [formLoading, setFormLoading] = useState(false)

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deletingUser, setDeletingUser] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const [toast, setToast] = useState({ message: '', type: 'success' })

  const showToast = (message, type = 'success') => setToast({ message, type })

  const handleCloseForm = useCallback(() => setFormOpen(false), [])
  const handleCloseConfirm = useCallback(() => {
    setConfirmOpen(false)
    setDeletingUser(null)
  }, [])
  const handleCloseToast = useCallback(() => setToast(t => ({ ...t, message: '' })), [])

  const loadUsers = useCallback(async () => {
    setLoading(true)
    setFetchError(null)
    try {
      setUsers(await getUsers())
    } catch (err) {
      setFetchError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadUsers() }, [loadUsers])

  function openCreate() {
    setEditingUser(null)
    setFormOpen(true)
  }

  function openEdit(user) {
    setEditingUser(user)
    setFormOpen(true)
  }

  function openDelete(user) {
    setDeletingUser(user)
    setConfirmOpen(true)
  }

  async function handleSave(data) {
    setFormLoading(true)
    try {
      if (editingUser) {
        await updateUser(editingUser.id, data)
        showToast('Usuário atualizado com sucesso!')
      } else {
        await createUser(data)
        showToast('Usuário criado com sucesso!')
      }
      setFormOpen(false)
      loadUsers()
    } finally {
      setFormLoading(false)
    }
  }

  async function handleDelete() {
    setDeleteLoading(true)
    try {
      await deleteUser(deletingUser.id)
      showToast('Usuário removido com sucesso!')
      setConfirmOpen(false)
      setDeletingUser(null)
      loadUsers()
    } catch (err) {
      showToast(err.message, 'error')
      setConfirmOpen(false)
    } finally {
      setDeleteLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Usuários</h1>
            <p className="text-sm text-gray-500 mt-0.5">Gerencie os usuários do sistema</p>
          </div>
          <button
            onClick={openCreate}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Novo Usuário
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        {loading ? (
          <div className="flex justify-center py-24">
            <svg className="animate-spin h-8 w-8 text-blue-600" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
          </div>
        ) : fetchError ? (
          <div className="text-center py-24">
            <p className="text-red-600 font-medium mb-1">Erro ao carregar usuários</p>
            <p className="text-sm text-gray-500 mb-4">{fetchError}</p>
            <button
              onClick={loadUsers}
              className="px-4 py-2 text-sm font-medium text-blue-600 border border-blue-300 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Tentar novamente
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {users.length === 0 ? (
              <div className="text-center py-24 text-gray-400">
                <svg className="w-12 h-12 mx-auto mb-3 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="font-medium text-gray-500">Nenhum usuário cadastrado</p>
                <p className="text-sm mt-1">Clique em "Novo Usuário" para começar.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="text-left px-6 py-3 font-medium text-gray-500 uppercase tracking-wider text-xs">Nome</th>
                      <th className="text-left px-6 py-3 font-medium text-gray-500 uppercase tracking-wider text-xs">E-mail</th>
                      <th className="text-left px-6 py-3 font-medium text-gray-500 uppercase tracking-wider text-xs">Criado em</th>
                      <th className="text-left px-6 py-3 font-medium text-gray-500 uppercase tracking-wider text-xs">Atualizado em</th>
                      <th className="px-6 py-3 w-24" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {users.map(user => (
                      <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-medium text-gray-800">{user.name}</td>
                        <td className="px-6 py-4 text-gray-600">{user.email}</td>
                        <td className="px-6 py-4 text-gray-500 whitespace-nowrap">{formatDate(user.createdAt)}</td>
                        <td className="px-6 py-4 text-gray-500 whitespace-nowrap">{formatDate(user.updatedAt)}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => openEdit(user)}
                              className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors cursor-pointer"
                              aria-label={`Editar ${user.name}`}
                              title={`Editar ${user.name}`}
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                  d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => openDelete(user)}
                              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                              aria-label={`Remover ${user.name}`}
                              title={`Remover ${user.name}`}
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>

      <UserForm
        isOpen={formOpen}
        user={editingUser}
        onSave={handleSave}
        onCancel={handleCloseForm}
        isLoading={formLoading}
      />

      <ConfirmDialog
        isOpen={confirmOpen}
        userName={deletingUser?.name}
        onConfirm={handleDelete}
        onCancel={handleCloseConfirm}
        isLoading={deleteLoading}
      />

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={handleCloseToast}
      />
    </div>
  )
}
