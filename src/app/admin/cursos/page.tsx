"use client"

import AddCourseModal from "@/components/shared/AddCourseModal"
import DeleteConfirmationModal from "@/components/shared/DeleteConfirmationModal"
import EditCourseModal from "@/components/shared/EditCourseModal"
import { CreateCourseData, useCourses } from "@/hooks/useCourses"
import { Edit, GraduationCap, Loader2, Plus, RefreshCw, Search, Trash2, Users } from "lucide-react"
import { useMemo, useState } from "react"

export default function CursosPage() {
    const [searchTerm, setSearchTerm] = useState("")
    const [showAddModal, setShowAddModal] = useState(false)
    const [showEditModal, setShowEditModal] = useState(false)
    const [editingCourse, setEditingCourse] = useState<any>(null)
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

    // Hook para gerenciar cursos
    const {
        courses: cursos,
        loading,
        error,
        createCourse,
        updateCourse,
        deleteCourse,
        fetchCourses
    } = useCourses()

    // Funções para gerenciar CRUD
    const handleCreateCourse = async (data: CreateCourseData) => {
        try {
            await createCourse(data)
            setShowAddModal(false)
        } catch (error) {
            console.error("Erro ao criar curso:", error)
        }
    }

    const handleEditCourse = (course: any) => {
        setEditingCourse(course)
        setShowEditModal(true)
    }

    const handleUpdateCourse = async (data: any) => {
        try {
            await updateCourse(editingCourse.id, data)
            setShowEditModal(false)
            setEditingCourse(null)
        } catch (error) {
            console.error("Erro ao atualizar curso:", error)
        }
    }

    const handleDeleteCourse = async (id: string) => {
        try {
            await deleteCourse(id)
            setDeleteConfirm(null)
        } catch (error) {
            console.error("Erro ao excluir curso:", error)
        }
    }

    const filteredCursos = useMemo(() => {
        const term = searchTerm.toLowerCase()
        return cursos.filter((curso: any) =>
            curso.name.toLowerCase().includes(term) ||
            curso.code.toLowerCase().includes(term) ||
            curso.coordinator.toLowerCase().includes(term)
        )
    }, [cursos, searchTerm])

    const getStatusColor = (status: string) => {
        return status === "ativo"
            ? "bg-green-100 text-green-800"
            : "bg-red-100 text-red-800"
    }

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString("pt-BR")
    }

    // Loading state
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="flex flex-col items-center">
                    <Loader2 className="w-8 h-8 animate-spin text-blue-600 mb-4" />
                    <p className="text-slate-600">Carregando cursos...</p>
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
                        <GraduationCap className="w-5 h-5 text-red-400" />
                    </div>
                    <div className="ml-3">
                        <h3 className="text-sm font-medium text-red-800">Erro ao carregar cursos</h3>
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
                    <h1 className="text-3xl font-bold text-slate-900">Cursos</h1>
                    <p className="text-slate-600 mt-2">Gerencie os cursos da FATEC</p>
                </div>
                <div className="flex gap-2 mt-4 sm:mt-0">
                    <button
                        onClick={() => fetchCourses()}
                        className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 transition-colors flex items-center"
                    >
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Atualizar
                    </button>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Novo Curso
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                    <div className="flex items-center">
                        <GraduationCap className="w-8 h-8 text-blue-500 mr-3" />
                        <div>
                            <p className="text-sm text-slate-600">Total de Cursos</p>
                            <p className="text-2xl font-bold text-slate-900">{cursos.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                    <div className="flex items-center">
                        <Users className="w-8 h-8 text-green-500 mr-3" />
                        <div>
                            <p className="text-sm text-slate-600">Total de Alunos</p>
                            <p className="text-2xl font-bold text-slate-900">
                                {cursos.reduce((total, curso) => total + curso.students, 0)}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                    <div className="flex items-center">
                        <RefreshCw className="w-8 h-8 text-purple-500 mr-3" />
                        <div>
                            <p className="text-sm text-slate-600">Dados Dinâmicos</p>
                            <p className="text-sm font-medium text-slate-900">Atualizados em tempo real</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Search */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Buscar cursos..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
            </div>


            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCursos.map((curso) => (
                    <div key={curso.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center">
                                <div className="p-2 bg-blue-100 rounded-lg mr-3">
                                    <GraduationCap className="w-5 h-5 text-blue-600" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-slate-900">{curso.name}</h3>
                                    <p className="text-sm text-slate-500">{curso.code}</p>
                                </div>
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(curso.status)}`}>
                                {curso.status}
                            </span>
                        </div>

                        <div className="space-y-2 mb-4">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Duração:</span>
                                <span className="font-medium">{curso.duration}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500 flex items-center">
                                    <Users className="w-3 h-3 mr-1" />
                                    Alunos:
                                </span>
                                <span className="font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full text-xs">
                                    {curso.students} ativos
                                </span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Coordenador:</span>
                                <span className="font-medium">{curso.coordinator}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Criado em:</span>
                                <span className="font-medium">{formatDate(curso.createdAt)}</span>
                            </div>
                        </div>

                        <div className="flex space-x-2">
                            <button
                                onClick={() => handleEditCourse(curso)}
                                className="flex-1 bg-blue-100 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-200 transition-colors flex items-center justify-center text-sm"
                            >
                                <Edit className="w-4 h-4 mr-1" />
                                Editar
                            </button>
                            <button
                                onClick={() => setDeleteConfirm(curso.id)}
                                className="flex-1 bg-red-100 text-red-700 px-3 py-2 rounded-lg hover:bg-red-200 transition-colors flex items-center justify-center text-sm"
                            >
                                <Trash2 className="w-4 h-4 mr-1" />
                                Excluir
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {!loading && filteredCursos.length === 0 && (
                <div className="text-center py-12">
                    <GraduationCap className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900 mb-2">Nenhum curso encontrado</h3>
                    <p className="text-slate-500 mb-4">Tente ajustar os filtros de busca ou criar um novo curso.</p>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Criar Primeiro Curso
                    </button>
                </div>
            )}

            {/* Add Course Modal */}
            {showAddModal && (
                <AddCourseModal
                    onClose={() => setShowAddModal(false)}
                    onSubmit={handleCreateCourse}
                />
            )}

            {/* Edit Course Modal */}
            {showEditModal && editingCourse && (
                <EditCourseModal
                    course={editingCourse}
                    onClose={() => {
                        setShowEditModal(false)
                        setEditingCourse(null)
                    }}
                    onSubmit={handleUpdateCourse}
                />
            )}

            {/* Delete Confirmation Modal */}
            {deleteConfirm && (
                <DeleteConfirmationModal
                    onClose={() => setDeleteConfirm(null)}
                    onConfirm={() => handleDeleteCourse(deleteConfirm)}
                />
            )}
        </div>
    )
}
