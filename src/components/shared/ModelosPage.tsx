"use client"

import { useAuth } from "@/hooks/useAuth"
import { useDocuments } from "@/hooks/useDocuments"
import { Download, Edit, Eye, FileText, Plus, Search, Trash2 } from "lucide-react"
import { useEffect, useMemo, useState } from "react"

interface Modelo {
    id: number
    name: string
    description: string
    type: string
    version: string
    lastModified: string
    downloads: number
    status: string
}

interface ModelosPageProps {
    showActions?: boolean
    canCreate?: boolean
    canEdit?: boolean
    canDelete?: boolean
    title?: string
    description?: string
}

export default function ModelosPage({
    showActions = true,
    canCreate = false,
    canEdit = false,
    canDelete = false,
    title = "Modelos de Documentos",
    description = "Visualize os modelos disponíveis para download"
}: ModelosPageProps) {
    const [searchTerm, setSearchTerm] = useState("")
    const [showAddModal, setShowAddModal] = useState(false)
    const { documents, loading, error, uploadDocument, deleteDocument, updateDocument } = useDocuments()
    const [editing, setEditing] = useState<any | null>(null)
    const [toDelete, setToDelete] = useState<any | null>(null)
    const [courses, setCourses] = useState<Array<{ id: string, name: string }>>([])
    const [coursesLoading, setCoursesLoading] = useState(false)
    const [coursesError, setCoursesError] = useState<string | null>(null)
    
    // Hook para obter dados do usuário atual
    const { user: currentUser } = useAuth()

    useEffect(() => {
        const loadCourses = async () => {
            try {
                setCoursesLoading(true)
                setCoursesError(null)
                const res = await fetch("/api/courses")
                if (!res.ok) throw new Error("Erro ao carregar cursos")
                const data = await res.json()
                setCourses(data.map((c: any) => ({ id: c.id, name: c.name })))
            } catch (err) {
                setCoursesError(err instanceof Error ? err.message : "Erro ao carregar cursos")
            } finally {
                setCoursesLoading(false)
            }
        }
        if (canCreate || canEdit) loadCourses()
    }, [canCreate, canEdit])

    const courseIdToName = useMemo(() => Object.fromEntries(courses.map(c => [c.id, c.name])), [courses])

    // Filtrar modelos baseado no usuário atual
    const filteredModelos = useMemo(() => {
        let filtered = documents.filter(modelo =>
            (modelo.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
            (modelo.description || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
            (modelo.type || "").toLowerCase().includes(searchTerm.toLowerCase())
        )

        // Se for coordenador, filtrar apenas modelos do seu curso
        if (currentUser?.role === "coordenador" && currentUser?.course) {
            filtered = filtered.filter(modelo => 
                modelo.course === currentUser.course || 
                !modelo.course // Incluir modelos sem curso específico
            )
        }

        return filtered
    }, [documents, searchTerm, currentUser])

    const getStatusColor = (status: string) => {
        return status === "ativo"
            ? "bg-green-100 text-green-800"
            : "bg-red-100 text-red-800"
    }

    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString("pt-BR")
    }

    return (
        <div className="space-y-6">
            {loading && (
                <div className="text-sm text-slate-500">Carregando modelos...</div>
            )}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2 rounded">{error}</div>
            )}
            {/* Header */}
            {canCreate && (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
                        <p className="text-slate-600 mt-2">{description}</p>
                    </div>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="mt-4 sm:mt-0 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Novo Modelo
                    </button>
                </div>
            )}

            {!canCreate && (
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
                    <p className="text-slate-600 mt-2">{description}</p>
                </div>
            )}

            {/* Search */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Buscar modelos..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
            </div>

            {/* Models Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredModelos.map((modelo) => (
                    <div key={modelo.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center">
                                <div className="p-2 bg-blue-100 rounded-lg mr-3">
                                    <FileText className="w-5 h-5 text-blue-600" />
                                </div>
                                <div>
                                    {(canEdit || canDelete) && (
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(modelo.status)}`}>
                                            {modelo.status}
                                        </span>
                                    )}
                                    <h3 className="font-semibold text-slate-900">{modelo.name}</h3>
                                    <p className="text-sm text-slate-500">{modelo.type}</p>
                                </div>
                            </div>
                        </div>

                        <p className="text-sm text-slate-600 mb-4">{modelo.description}</p>

                        <div className="space-y-2 mb-4">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Versão:</span>
                                <span className="font-medium">{modelo.version}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Curso:</span>
                                <span className="font-medium">{modelo.course}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Downloads:</span>
                                <span className="font-medium">{modelo.downloads}</span>
                            </div>
                            {(canEdit || canDelete) && (
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Modificado:</span>
                                    <span className="font-medium">{formatDate(modelo.updatedAt)}</span>
                                </div>
                            )}
                        </div>

                        <div className="flex space-x-2">
                            <button 
                                onClick={async () => {
                                    try {
                                        const response = await fetch(`/api/documentos/${modelo.id}/view`)
                                        if (response.ok) {
                                            const data = await response.json()
                                            window.open(data.viewUrl, '_blank')
                                        }
                                    } catch (error) {
                                        console.error('Erro ao visualizar:', error)
                                    }
                                }}
                                className="flex-1 bg-slate-100 text-slate-700 px-3 py-2 rounded-lg hover:bg-slate-200 transition-colors flex items-center justify-center text-sm"
                            >
                                <Eye className="w-4 h-4 mr-1" />
                                Visualizar
                            </button>
                            <button 
                                onClick={async () => {
                                    try {
                                        const response = await fetch(`/api/documentos/${modelo.id}/download`)
                                        if (response.ok) {
                                            const data = await response.json()
                                            const link = document.createElement('a')
                                            link.href = data.downloadUrl
                                            link.download = modelo.fileName || 'documento.pdf'
                                            link.target = '_blank'
                                            document.body.appendChild(link)
                                            link.click()
                                            document.body.removeChild(link)
                                        }
                                    } catch (error) {
                                        console.error('Erro ao baixar:', error)
                                    }
                                }}
                                className="flex-1 bg-blue-100 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-200 transition-colors flex items-center justify-center text-sm"
                            >
                                <Download className="w-4 h-4 mr-1" />
                                Baixar
                            </button>
                        </div>

                        {showActions && (canEdit || canDelete) && (
                            <div className="flex space-x-2 mt-3">
                                {canEdit && (
                                    <button onClick={() => setEditing(modelo)} className="flex-1 bg-yellow-100 text-yellow-700 px-3 py-2 rounded-lg hover:bg-yellow-200 transition-colors flex items-center justify-center text-sm">
                                        <Edit className="w-4 h-4 mr-1" />
                                        Editar
                                    </button>
                                )}
                                {canDelete && (
                                    <button onClick={() => setToDelete(modelo)} className="flex-1 bg-red-100 text-red-700 px-3 py-2 rounded-lg hover:bg-red-200 transition-colors flex items-center justify-center text-sm">
                                        <Trash2 className="w-4 h-4 mr-1" />
                                        Excluir
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {filteredModelos.length === 0 && !loading && (
                <div className="text-center py-12">
                    <FileText className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900 mb-2">Nenhum modelo encontrado</h3>
                    <p className="text-slate-500 mb-4">
                        {canCreate
                            ? "Tente ajustar os filtros de busca ou criar um novo modelo."
                            : "Tente ajustar os filtros de busca."
                        }
                    </p>
                    {canCreate && (
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Criar Primeiro Modelo
                        </button>
                    )}
                </div>
            )}

            {/* Add Model Modal - Only for Admin */}
            {canCreate && showAddModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
                        <h3 className="text-lg font-semibold text-slate-900 mb-4">Novo Modelo de Documento</h3>

                        <form id="create-model-form" className="space-y-4" onSubmit={async (e) => {
                            e.preventDefault()
                            const formEl = e.currentTarget as HTMLFormElement
                            const name = (formEl.querySelector('[name="name"]') as HTMLInputElement)?.value
                            const description = (formEl.querySelector('[name="description"]') as HTMLTextAreaElement)?.value
                            const type = (formEl.querySelector('[name="type"]') as HTMLSelectElement)?.value
                            const version = (formEl.querySelector('[name="version"]') as HTMLInputElement)?.value
                            const fileInput = formEl.querySelector('[name="file"]') as HTMLInputElement
                            const file = fileInput?.files?.[0]
                            if (!name || !type || !file) return
                            
                            // Lógica para coordenadores vs administradores
                            let courseId: string | undefined
                            let courseName: string | undefined
                            
                            if (currentUser?.role === "coordenador") {
                                // Para coordenadores, usar o curso do usuário
                                courseName = currentUser.course || undefined
                                // Encontrar o ID do curso baseado no nome
                                const course = courses.find(c => c.name === currentUser.course)
                                courseId = course?.id
                            } else {
                                // Para administradores, usar o curso selecionado
                                const courseIdSelect = (formEl.querySelector('[name="courseId"]') as HTMLSelectElement)?.value
                                const trimmedCourseId = (courseIdSelect || "").trim()
                                courseId = trimmedCourseId || undefined
                                courseName = trimmedCourseId ? courseIdToName[trimmedCourseId] : undefined
                            }
                            
                            await uploadDocument({ name, description, type, version, file, courseId, course: courseName })
                            setShowAddModal(false)
                        }}>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">
                                    Nome do Modelo
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Ex: Termo de Compromisso"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">
                                    Descrição
                                </label>
                                <textarea
                                    name="description"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    rows={3}
                                    placeholder="Descreva o propósito do documento"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">
                                    Tipo
                                </label>
                                <select name="type" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                    <option value="">Selecione o tipo</option>
                                    <option value="supervisionado">Estágio Supervisionado</option>
                                    <option value="equivalencia">Equivalência</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">
                                    Versão
                                </label>
                                <input
                                    type="text"
                                    name="version"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="v1.0"
                                />
                            </div>

                            {/* Campo de curso - apenas para administradores */}
                            {currentUser?.role !== "coordenador" && (
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Curso
                                    </label>
                                    <select name="courseId" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                        <option value="">Todos os cursos</option>
                                        {courses.map((c) => (
                                            <option key={c.id} value={c.id}>{c.name}</option>
                                        ))}
                                    </select>
                                    {coursesLoading && <p className="text-xs text-slate-500 mt-1">Carregando cursos...</p>}
                                    {coursesError && <p className="text-xs text-red-600 mt-1">{coursesError}</p>}
                                </div>
                            )}
                            
                            {/* Para coordenadores, mostrar curso fixo */}
                            {currentUser?.role === "coordenador" && currentUser?.course && (
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Curso
                                    </label>
                                    <div className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-600">
                                        {currentUser.course}
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1">Modelo será criado para o seu curso</p>
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">
                                    Arquivo do Modelo
                                </label>
                                <input
                                    type="file"
                                    name="file"
                                    accept=".doc,.docx,.pdf"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                        </form>

                        <div className="flex space-x-3 mt-6">
                            <button
                                onClick={() => setShowAddModal(false)}
                                className="flex-1 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                form="create-model-form"
                                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                Criar Modelo
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Model Modal */}
            {editing && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
                        <h3 className="text-lg font-semibold text-slate-900 mb-4">Editar Modelo</h3>
                        <form className="space-y-4" onSubmit={async (e) => {
                            e.preventDefault()
                            const formEl = e.currentTarget as HTMLFormElement
                            const name = (formEl.querySelector('[name="name"]') as HTMLInputElement)?.value
                            const description = (formEl.querySelector('[name="description"]') as HTMLTextAreaElement)?.value
                            const type = (formEl.querySelector('[name="type"]') as HTMLSelectElement)?.value
                            const version = (formEl.querySelector('[name="version"]') as HTMLInputElement)?.value
                            const fileInput = formEl.querySelector('[name="file"]') as HTMLInputElement
                            const file = fileInput?.files?.[0]
                            
                            // Lógica para coordenadores vs administradores
                            let courseId: string | null
                            let courseName: string
                            
                            if (currentUser?.role === "coordenador") {
                                // Para coordenadores, usar o curso do usuário
                                courseName = currentUser.course || ""
                                // Encontrar o ID do curso baseado no nome
                                const course = courses.find(c => c.name === currentUser.course)
                                courseId = course?.id || null
                            } else {
                                // Para administradores, usar o curso selecionado
                                const courseIdSelect = (formEl.querySelector('[name="courseId"]') as HTMLSelectElement)?.value
                                const trimmedCourseId = (courseIdSelect || "").trim()
                                courseId = trimmedCourseId || null
                                courseName = trimmedCourseId ? courseIdToName[trimmedCourseId] : ""
                            }
                            
                            await updateDocument(editing.id, { name, description, type, version, file, courseId, course: courseName })
                            setEditing(null)
                        }}>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Nome do Modelo</label>
                                <input defaultValue={editing.name} name="name" type="text" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Descrição</label>
                                <textarea defaultValue={editing.description || ''} name="description" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" rows={3} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Tipo</label>
                                <select defaultValue={editing.type} name="type" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                    <option value="supervisionado">Estágio Supervisionado</option>
                                    <option value="equivalencia">Equivalência</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Versão</label>
                                <input defaultValue={editing.version} name="version" type="text" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                            </div>
                            {/* Campo de curso - apenas para administradores */}
                            {currentUser?.role !== "coordenador" && (
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Curso</label>
                                    <select defaultValue={(editing.courseId || "") as string} name="courseId" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                        <option value="">Todos os cursos</option>
                                        {courses.map((c) => (
                                            <option key={c.id} value={c.id}>{c.name}</option>
                                        ))}
                                    </select>
                                </div>
                            )}
                            
                            {/* Para coordenadores, mostrar curso fixo */}
                            {currentUser?.role === "coordenador" && currentUser?.course && (
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Curso</label>
                                    <div className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-600">
                                        {currentUser.course}
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1">Modelo pertence ao seu curso</p>
                                </div>
                            )}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Substituir Arquivo (opcional)</label>
                                <input name="file" type="file" accept=".doc,.docx,.pdf" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                            </div>
                            <div className="flex space-x-3 mt-6">
                                <button type="button" onClick={() => setEditing(null)} className="flex-1 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 transition-colors">Cancelar</button>
                                <button type="submit" className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">Salvar</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Dialog */}
            {toDelete && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6">
                        <h3 className="text-lg font-semibold text-slate-900 mb-2">Excluir modelo</h3>
                        <p className="text-sm text-slate-600">Tem certeza que deseja excluir "{toDelete.name}"? Esta ação não pode ser desfeita.</p>
                        <div className="flex space-x-3 mt-6">
                            <button onClick={() => setToDelete(null)} className="flex-1 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 transition-colors">Cancelar</button>
                            <button onClick={async () => { await deleteDocument(toDelete.id); setToDelete(null) }} className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">Excluir</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
