"use client"

import { useState } from "react"
import { Search, Plus, Edit, Trash2, Settings, Shield, Eye, Users, FileText, BarChart3, Loader2 } from "lucide-react"
import { usePermissions, type CreatePermissionData } from "@/hooks/usePermissions"
import AddPermissionModal from "@/components/shared/AddPermissionModal"
import EditPermissionModal from "@/components/shared/EditPermissionModal"
import DeleteConfirmationModal from "@/components/shared/DeleteConfirmationModal"

export default function PermissoesPage() {
    const [searchTerm, setSearchTerm] = useState("")
    const [categoryFilter, setCategoryFilter] = useState("")
    const [showAddModal, setShowAddModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)
    const [editingPermission, setEditingPermission] = useState<any>(null)
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
    
    // Hook para gerenciar permissões
    const { 
        permissions: permissoes, 
        loading, 
        error, 
        createPermission, 
        updatePermission, 
        deletePermission 
    } = usePermissions()

    const categories = ["Documentos", "Usuários", "Relatórios", "Cursos", "Estágios", "Sistema"]
    const roles = ["admin", "coordenador", "aluno", "supervisor"]

    const filteredPermissoes = permissoes.filter(permissao => {
        const matchesSearch = 
            permissao.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            permissao.description.toLowerCase().includes(searchTerm.toLowerCase())
        
        const matchesCategory = categoryFilter === "" || permissao.category === categoryFilter

        return matchesSearch && matchesCategory
    })

    const getCategoryIcon = (category: string) => {
        switch (category) {
            case "Documentos":
                return FileText
            case "Usuários":
                return Users
            case "Relatórios":
                return BarChart3
            case "Cursos":
                return Shield
            case "Estágios":
                return Settings
            case "Sistema":
                return Settings
            default:
                return Settings
        }
    }

    const getCategoryColor = (category: string) => {
        switch (category) {
            case "Documentos":
                return "bg-blue-100 text-blue-800"
            case "Usuários":
                return "bg-green-100 text-green-800"
            case "Relatórios":
                return "bg-purple-100 text-purple-800"
            case "Cursos":
                return "bg-yellow-100 text-yellow-800"
            case "Estágios":
                return "bg-orange-100 text-orange-800"
            case "Sistema":
                return "bg-red-100 text-red-800"
            default:
                return "bg-gray-100 text-gray-800"
        }
    }

    const getRoleColor = (role: string) => {
        switch (role) {
            case "admin":
                return "bg-red-100 text-red-800"
            case "coordenador":
                return "bg-blue-100 text-blue-800"
            case "aluno":
                return "bg-green-100 text-green-800"
            case "supervisor":
                return "bg-purple-100 text-purple-800"
            default:
                return "bg-gray-100 text-gray-800"
        }
    }

    const getRoleLabel = (role: string) => {
        switch (role) {
            case "admin":
                return "Administrador"
            case "coordenador":
                return "Coordenador"
            case "aluno":
                return "Aluno"
            case "supervisor":
                return "Supervisor"
            default:
                return role
        }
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
    const handleCreatePermission = async (data: CreatePermissionData) => {
        try {
            await createPermission(data)
            setShowAddModal(false)
        } catch (error) {
            console.error("Erro ao criar permissão:", error)
        }
    }

    const handleEditPermission = (permission: any) => {
        setEditingPermission(permission)
        setShowEditModal(true)
    }

    const handleUpdatePermission = async (data: any) => {
        try {
            await updatePermission(editingPermission.id, data)
            setShowEditModal(false)
            setEditingPermission(null)
        } catch (error) {
            console.error("Erro ao atualizar permissão:", error)
        }
    }

    const handleDeletePermission = async (id: string) => {
        try {
            await deletePermission(id)
            setDeleteConfirm(null)
        } catch (error) {
            console.error("Erro ao excluir permissão:", error)
        }
    }

    // Loading state
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="flex flex-col items-center">
                    <Loader2 className="w-8 h-8 animate-spin text-blue-600 mb-4" />
                    <p className="text-slate-600">Carregando permissões...</p>
                </div>
            </div>
        )
    }

    // Error state
    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <div className="flex items-center">
                    <div className="flex-shrink-0">
                        <Shield className="w-5 h-5 text-red-400" />
                    </div>
                    <div className="ml-3">
                        <h3 className="text-sm font-medium text-red-800">Erro ao carregar permissões</h3>
                        <div className="mt-2 text-sm text-red-700">
                            <p>{error}</p>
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
                    <h1 className="text-3xl font-bold text-slate-900">Permissões</h1>
                    <p className="text-slate-600 mt-2">Gerencie as permissões e níveis de acesso do sistema</p>
                </div>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="mt-4 sm:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Nova Permissão
                </button>
            </div>

            {/* Search and Filters */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Buscar permissões..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">Todas as categorias</option>
                        {categories.map(category => (
                            <option key={category} value={category}>{category}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                    <div className="flex items-center">
                        <Settings className="w-8 h-8 text-blue-500 mr-3" />
                        <div>
                            <p className="text-sm text-slate-600">Total de Permissões</p>
                            <p className="text-2xl font-bold text-slate-900">{permissoes.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                    <div className="flex items-center">
                        <Shield className="w-8 h-8 text-green-500 mr-3" />
                        <div>
                            <p className="text-sm text-slate-600">Permissões Ativas</p>
                            <p className="text-2xl font-bold text-slate-900">
                                {permissoes.filter(p => p.status === "ativo").length}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                    <div className="flex items-center">
                        <Eye className="w-8 h-8 text-purple-500 mr-3" />
                        <div>
                            <p className="text-sm text-slate-600">Categorias</p>
                            <p className="text-2xl font-bold text-slate-900">{categories.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                    <div className="flex items-center">
                        <Users className="w-8 h-8 text-orange-500 mr-3" />
                        <div>
                            <p className="text-sm text-slate-600">Níveis de Acesso</p>
                            <p className="text-2xl font-bold text-slate-900">{roles.length}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Permissions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPermissoes.map((permissao) => {
                    const CategoryIcon = getCategoryIcon(permissao.category)
                    return (
                        <div key={permissao.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center">
                                    <div className="p-2 bg-blue-100 rounded-lg mr-3">
                                        <CategoryIcon className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-900">{permissao.name}</h3>
                                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(permissao.category)}`}>
                                            {permissao.category}
                                        </span>
                                    </div>
                                </div>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(permissao.status)}`}>
                                    {permissao.status}
                                </span>
                            </div>

                            <p className="text-sm text-slate-600 mb-4">{permissao.description}</p>

                            <div className="mb-4">
                                <p className="text-xs font-medium text-slate-500 mb-2">Níveis de Acesso:</p>
                                <div className="flex flex-wrap gap-1">
                                    {permissao.roles.map((role) => (
                                        <span
                                            key={role}
                                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(role)}`}
                                        >
                                            {getRoleLabel(role)}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex space-x-2">
                                <button 
                                    onClick={() => handleEditPermission(permissao)}
                                    className="flex-1 bg-blue-100 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-200 transition-colors flex items-center justify-center text-sm"
                                >
                                    <Edit className="w-4 h-4 mr-1" />
                                    Editar
                                </button>
                                <button 
                                    onClick={() => setDeleteConfirm(permissao.id)}
                                    className="flex-1 bg-red-100 text-red-700 px-3 py-2 rounded-lg hover:bg-red-200 transition-colors flex items-center justify-center text-sm"
                                >
                                    <Trash2 className="w-4 h-4 mr-1" />
                                    Excluir
                                </button>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Empty State */}
            {filteredPermissoes.length === 0 && (
                <div className="text-center py-12">
                    <Settings className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900 mb-2">Nenhuma permissão encontrada</h3>
                    <p className="text-slate-500 mb-4">Tente ajustar os filtros de busca ou criar uma nova permissão.</p>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Criar Primeira Permissão
                    </button>
                </div>
            )}

            {/* Add Permission Modal */}
            {showAddModal && (
                <AddPermissionModal
                    onClose={() => setShowAddModal(false)}
                    onSubmit={handleCreatePermission}
                    categories={categories}
                    roles={roles}
                    getRoleLabel={getRoleLabel}
                />
            )}

            {/* Edit Permission Modal */}
            {showEditModal && editingPermission && (
                <EditPermissionModal
                    permission={editingPermission}
                    onClose={() => {
                        setShowEditModal(false)
                        setEditingPermission(null)
                    }}
                    onSubmit={handleUpdatePermission}
                    categories={categories}
                    roles={roles}
                    getRoleLabel={getRoleLabel}
                />
            )}

            {/* Delete Confirmation Modal */}
            {deleteConfirm && (
                <DeleteConfirmationModal
                    onClose={() => setDeleteConfirm(null)}
                    onConfirm={() => handleDeletePermission(deleteConfirm)}
                />
            )}
        </div>
    )
}
