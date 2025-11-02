"use client"

import AddUserModal from "@/components/shared/AddUserModal"
import DeleteConfirmationModal from "@/components/shared/DeleteConfirmationModal"
import EditUserModal from "@/components/shared/EditUserModal"
import { useCourses } from "@/hooks/useCourses"
import { useRoles } from "@/hooks/useRoles"
import { useUsers, type CreateUserData } from "@/hooks/useUsers"
import { Edit, Loader2, Plus, Search, Shield, Trash2, User } from "lucide-react"
import { useState } from "react"

export default function UsuariosPage() {
    const [searchTerm, setSearchTerm] = useState("")
    const [roleFilter, setRoleFilter] = useState("")
    const [showAddModal, setShowAddModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)
    const [editingUser, setEditingUser] = useState<any>(null)
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

    // Hook para gerenciar usuários
    const {
        users: usuarios,
        loading,
        error,
        createUser,
        updateUser,
        deleteUser
    } = useUsers()

    // Hooks para dados dinâmicos
    const { roles: rolesData, loading: rolesLoading, error: rolesError } = useRoles()
    const { courses: coursesData, loading: coursesLoading, error: coursesError } = useCourses()

    // Função para converter nome do role para slug
    const roleNameToSlug = (name: string): string => {
        const normalized = name.toLowerCase()
        if (normalized.includes("administrador") || normalized.includes("admin")) return "admin"
        if (normalized.includes("coordenador")) return "coordenador"
        if (normalized.includes("supervisor")) return "supervisor"
        if (normalized.includes("aluno")) return "aluno"
        return ""
    }

    // Transformar dados para o formato esperado pelos componentes
    const roles = rolesData.map(role => ({
        value: roleNameToSlug(role.name),
        label: role.name
    }))

    const courses = coursesData.map((course: any) => course.name)

    const filteredUsuarios = usuarios.filter(usuario => {
        const matchesSearch =
            usuario.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            usuario.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (usuario.ra && usuario.ra.includes(searchTerm))

        const matchesRole = roleFilter === "" || usuario.role === roleFilter

        return matchesSearch && matchesRole
    })

    const getRoleColor = (roleSlug: string) => {
        // Usar cores baseadas no slug do role
        if (roleSlug === "admin") {
            return "bg-red-100 text-red-800"
        } else if (roleSlug === "coordenador") {
            return "bg-blue-100 text-blue-800"
        } else if (roleSlug === "aluno") {
            return "bg-green-100 text-green-800"
        } else if (roleSlug === "supervisor") {
            return "bg-purple-100 text-purple-800"
        } else {
            return "bg-gray-100 text-gray-800"
        }
    }

    const getRoleLabel = (roleSlug: string) => {
        // Buscar o role nos dados dinâmicos usando o slug
        const roleData = rolesData.find(r => {
            const slug = roleNameToSlug(r.name)
            return slug === roleSlug
        })
        return roleData ? roleData.name : "Desconhecido"
    }

    const getStatusColor = (status: string) => {
        return status === "ativo"
            ? "bg-green-100 text-green-800"
            : "bg-red-100 text-red-800"
    }

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString("pt-BR")
    }

    // Funções para gerenciar CRUD
    const handleCreateUser = async (data: CreateUserData) => {
        try {
            await createUser(data)
            setShowAddModal(false)
        } catch (error) {
            console.error("Erro ao criar usuário:", error)
        }
    }

    const handleEditUser = (user: any) => {
        setEditingUser(user)
        setShowEditModal(true)
    }

    const handleUpdateUser = async (data: any) => {
        try {
            await updateUser(editingUser.id, data)
            setShowEditModal(false)
            setEditingUser(null)
        } catch (error) {
            console.error("Erro ao atualizar usuário:", error)
        }
    }

    const handleDeleteUser = async (id: string) => {
        try {
            await deleteUser(id)
            setDeleteConfirm(null)
        } catch (error) {
            console.error("Erro ao excluir usuário:", error)
        }
    }

    // Loading state
    if (loading || rolesLoading || coursesLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="flex flex-col items-center">
                    <Loader2 className="w-8 h-8 animate-spin text-blue-600 mb-4" />
                    <p className="text-slate-600">Carregando dados...</p>
                </div>
            </div>
        )
    }

    // Error state
    if (error || rolesError || coursesError) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <div className="flex items-center">
                    <div className="flex-shrink-0">
                        <Shield className="w-5 h-5 text-red-400" />
                    </div>
                    <div className="ml-3">
                        <h3 className="text-sm font-medium text-red-800">Erro ao carregar dados</h3>
                        <div className="mt-2 text-sm text-red-700">
                            <p>{error || rolesError || coursesError}</p>
                        </div>
                        <div className="mt-4">
                            <button
                                onClick={() => window.location.reload()}
                                className="bg-red-100 text-red-800 px-3 py-2 rounded-md text-sm hover:bg-red-200"
                            >
                                Tentar novamente
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Usuários</h1>
                    <p className="text-slate-600 mt-2">Gerencie todos os usuários do sistema</p>
                </div>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="mt-4 sm:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Novo Usuário
                </button>
            </div>

            {/* Search and Filters */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Buscar por nome, e-mail ou R.A..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <select
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value)}
                        className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">Todos os perfis</option>
                        {roles.map(role => (
                            <option key={role.value} value={role.value}>{role.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                    <div className="flex items-center">
                        <User className="w-8 h-8 text-blue-500 mr-3" />
                        <div>
                            <p className="text-sm text-slate-600">Total de Usuários</p>
                            <p className="text-2xl font-bold text-slate-900">{usuarios.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                    <div className="flex items-center">
                        <Shield className="w-8 h-8 text-green-500 mr-3" />
                        <div>
                            <p className="text-sm text-slate-600">Alunos</p>
                            <p className="text-2xl font-bold text-slate-900">
                                {usuarios.filter(u => u.role === "aluno").length}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                    <div className="flex items-center">
                        <Shield className="w-8 h-8 text-blue-500 mr-3" />
                        <div>
                            <p className="text-sm text-slate-600">Coordenadores</p>
                            <p className="text-2xl font-bold text-slate-900">
                                {usuarios.filter(u => u.role === "coordenador").length}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                    <div className="flex items-center">
                        <Shield className="w-8 h-8 text-red-500 mr-3" />
                        <div>
                            <p className="text-sm text-slate-600">Administradores</p>
                            <p className="text-2xl font-bold text-slate-900">
                                {usuarios.filter(u => u.role === "admin").length}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Usuário
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    E-mail
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    R.A
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Curso
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Perfil
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Ações
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {filteredUsuarios.map((usuario) => (
                                <tr key={usuario.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center mr-3">
                                                <User className="w-4 h-4 text-slate-600" />
                                            </div>
                                            <div>
                                                <div className="text-sm font-medium text-slate-900">
                                                    {usuario.name}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                        {usuario.email}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                        {usuario.ra || "-"}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                        {usuario.course || "-"}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleColor(usuario.role)}`}>
                                            {getRoleLabel(usuario.role)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(usuario.status)}`}>
                                            {usuario.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => handleEditUser(usuario)}
                                                className="text-blue-600 hover:text-blue-800"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => setDeleteConfirm(usuario.id)}
                                                className="text-red-600 hover:text-red-800"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add User Modal */}
            {showAddModal && (
                <AddUserModal
                    onClose={() => setShowAddModal(false)}
                    onSubmit={handleCreateUser}
                    roles={roles}
                    courses={courses}
                />
            )}

            {/* Edit User Modal */}
            {showEditModal && editingUser && (
                <EditUserModal
                    user={editingUser}
                    onClose={() => {
                        setShowEditModal(false)
                        setEditingUser(null)
                    }}
                    onSubmit={handleUpdateUser}
                    roles={roles}
                    courses={courses}
                />
            )}

            {/* Delete Confirmation Modal */}
            {deleteConfirm && (
                <DeleteConfirmationModal
                    onClose={() => setDeleteConfirm(null)}
                    onConfirm={() => handleDeleteUser(deleteConfirm)}
                />
            )}
        </div>
    )
}
