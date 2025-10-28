"use client"

import { useAuth } from "@/hooks/useAuth"
import { AlertCircle, CheckCircle, Clock, Download, Edit, Eye, Save, Search, User, X } from "lucide-react"
import { useEffect, useState } from "react"

interface Submission {
    id: string
    userId: string
    documentModelId: string
    fileName: string
    filePath: string
    fileSize: number
    mimeType: string
    status: "enviado" | "em-analise" | "aprovado" | "reprovado"
    notes: string | null
    createdAt: string
    updatedAt: string
    user: {
        id: string
        name: string
        email: string
        ra: string | null
        course: string | null
    }
    documentModel: {
        id: string
        name: string
        type: string
    }
}

interface DocumentosPageProps {
    showActions?: boolean
    showStats?: boolean
}

export default function DocumentosPage({ showActions = true, showStats = true }: DocumentosPageProps) {
    const [searchTerm, setSearchTerm] = useState("")
    const [statusFilter, setStatusFilter] = useState("")
    const [courseFilter, setCourseFilter] = useState("")
    const [submissions, setSubmissions] = useState<Submission[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [editingSubmission, setEditingSubmission] = useState<string | null>(null)
    const [editNotes, setEditNotes] = useState("")
    const [editStatus, setEditStatus] = useState("")
    const [saving, setSaving] = useState(false)
    const [showNotesModal, setShowNotesModal] = useState(false)
    const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null)
    
    // Hook para obter dados do usuário atual
    const { user: currentUser } = useAuth()

    // Carregar submissions
    useEffect(() => {
        const fetchSubmissions = async () => {
            try {
                setLoading(true)
                setError(null)
                
                const token = localStorage.getItem("token")
                if (!token) {
                    throw new Error("Token não encontrado")
                }

                const response = await fetch("/api/submissions", {
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                })

                if (!response.ok) {
                    throw new Error("Erro ao carregar envios")
                }

                const data = await response.json()
                setSubmissions(data)
            } catch (err) {
                setError(err instanceof Error ? err.message : "Erro ao carregar envios")
            } finally {
                setLoading(false)
            }
        }

        fetchSubmissions()
    }, [])

    // Filtrar submissions
    const filteredSubmissions = submissions.filter(submission => {
        const matchesSearch = 
            submission.documentModel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            submission.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (submission.user.ra && submission.user.ra.includes(searchTerm))
        
        const matchesStatus = statusFilter === "" || submission.status === statusFilter
        
        // Lógica de filtro por curso baseada no usuário
        let matchesCourse = true
        
        if (currentUser?.role === "coordenador" && currentUser?.course) {
            // Coordenadores veem apenas documentos do seu curso
            matchesCourse = submission.user.course === currentUser.course
        } else {
            // Administradores podem filtrar por curso específico
            matchesCourse = courseFilter === "" || (submission.user.course && submission.user.course.includes(courseFilter)) || false
        }

        return matchesSearch && matchesStatus && matchesCourse
    })

    // Função para abrir modal de anotações
    const openNotesModal = (submission: Submission) => {
        setSelectedSubmission(submission)
        setEditNotes(submission.notes || "")
        setEditStatus(submission.status)
        setShowNotesModal(true)
    }

    // Função para fechar modal
    const closeNotesModal = () => {
        setShowNotesModal(false)
        setSelectedSubmission(null)
        setEditNotes("")
        setEditStatus("")
    }

    // Função para salvar edição
    const saveEdit = async () => {
        if (!selectedSubmission) return

        try {
            setSaving(true)
            const token = localStorage.getItem("token")
            if (!token) throw new Error("Token não encontrado")

            const response = await fetch(`/api/submissions/${selectedSubmission.id}`, {
                method: "PATCH",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status: editStatus,
                    notes: editNotes
                })
            })

            if (!response.ok) {
                throw new Error("Erro ao atualizar envio")
            }

            // Atualizar lista local
            setSubmissions(prev => prev.map(sub => 
                sub.id === selectedSubmission.id 
                    ? { ...sub, status: editStatus as any, notes: editNotes }
                    : sub
            ))

            closeNotesModal()
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erro ao salvar")
        } finally {
            setSaving(false)
        }
    }

    // Função para download
    const handleDownload = async (submissionId: string, fileName: string) => {
        try {
            const token = localStorage.getItem("token")
            if (!token) throw new Error("Token não encontrado")

            const response = await fetch(`/api/submissions/${submissionId}/download`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            })

            if (!response.ok) {
                throw new Error("Erro ao baixar arquivo")
            }

            const data = await response.json()
            const link = document.createElement('a')
            link.href = data.downloadUrl
            link.download = fileName
            link.target = '_blank'
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erro ao baixar arquivo")
        }
    }

    // Função para visualizar
    const handleView = async (submissionId: string) => {
        try {
            const token = localStorage.getItem("token")
            if (!token) throw new Error("Token não encontrado")

            const response = await fetch(`/api/submissions/${submissionId}/view`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            })

            if (!response.ok) {
                throw new Error("Erro ao visualizar arquivo")
            }

            const data = await response.json()
            window.open(data.viewUrl, '_blank')
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erro ao visualizar arquivo")
        }
    }

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "aprovado":
                return <CheckCircle className="w-4 h-4 text-green-500" />
            case "em-analise":
                return <Clock className="w-4 h-4 text-yellow-500" />
            case "enviado":
                return <AlertCircle className="w-4 h-4 text-blue-500" />
            case "reprovado":
                return <AlertCircle className="w-4 h-4 text-red-500" />
            default:
                return <AlertCircle className="w-4 h-4 text-gray-400" />
        }
    }

    const getStatusText = (status: string) => {
        switch (status) {
            case "aprovado":
                return "Aprovado"
            case "em-analise":
                return "Em Análise"
            case "enviado":
                return "Enviado"
            case "reprovado":
                return "Reprovado"
            default:
                return "Desconhecido"
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case "aprovado":
                return "bg-green-100 text-green-800"
            case "em-analise":
                return "bg-yellow-100 text-yellow-800"
            case "enviado":
                return "bg-blue-100 text-blue-800"
            case "reprovado":
                return "bg-red-100 text-red-800"
            default:
                return "bg-gray-100 text-gray-800"
        }
    }

    const formatDate = (date: string | null) => {
        if (!date) return "-"
        return new Date(date).toLocaleDateString("pt-BR")
    }

    // Loading state
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="flex flex-col items-center">
                    <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4" />
                    <p className="text-slate-600">Carregando documentos...</p>
                </div>
            </div>
        )
    }

    // Error state
    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <div className="flex items-center">
                    <AlertCircle className="w-5 h-5 text-red-400 mr-3" />
                    <div>
                        <h3 className="text-sm font-medium text-red-800">Erro ao carregar documentos</h3>
                        <p className="text-sm text-red-700 mt-1">{error}</p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Search and Filters */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex flex-col lg:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Buscar por aluno, R.A ou documento..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">Todos os status</option>
                        <option value="enviado">Enviado</option>
                        <option value="em-analise">Em Análise</option>
                        <option value="aprovado">Aprovado</option>
                        <option value="reprovado">Reprovado</option>
                    </select>
                    {/* Filtro de curso - apenas para administradores */}
                    {currentUser?.role !== "coordenador" && (
                        <select
                            value={courseFilter}
                            onChange={(e) => setCourseFilter(e.target.value)}
                            className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="">Todos os cursos</option>
                            {Array.from(new Set(submissions.map(s => s.user.course).filter(Boolean))).map(course => (
                                <option key={course} value={course || ""}>{course}</option>
                            ))}
                        </select>
                    )}
                    
                    {/* Para coordenadores, mostrar curso fixo */}
                    {currentUser?.role === "coordenador" && currentUser?.course && (
                        <div className="px-3 py-2 border border-slate-300 rounded-lg bg-slate-50 text-slate-600 flex items-center">
                            <span className="text-sm">Curso: {currentUser.course}</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Stats */}
            {showStats && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                        <div className="flex items-center">
                            <CheckCircle className="w-8 h-8 text-green-500 mr-3" />
                            <div>
                                <p className="text-sm text-slate-600">Aprovados</p>
                                <p className="text-2xl font-bold text-slate-900">
                                    {filteredSubmissions.filter(s => s.status === "aprovado").length}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                        <div className="flex items-center">
                            <Clock className="w-8 h-8 text-yellow-500 mr-3" />
                            <div>
                                <p className="text-sm text-slate-600">Em Análise</p>
                                <p className="text-2xl font-bold text-slate-900">
                                    {filteredSubmissions.filter(s => s.status === "em-analise").length}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                        <div className="flex items-center">
                            <AlertCircle className="w-8 h-8 text-blue-500 mr-3" />
                            <div>
                                <p className="text-sm text-slate-600">Enviados</p>
                                <p className="text-2xl font-bold text-slate-900">
                                    {filteredSubmissions.filter(s => s.status === "enviado").length}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                        <div className="flex items-center">
                            <User className="w-8 h-8 text-blue-500 mr-3" />
                            <div>
                                <p className="text-sm text-slate-600">
                                    {currentUser?.role === "coordenador" ? "Total (Seu Curso)" : "Total"}
                                </p>
                                <p className="text-2xl font-bold text-slate-900">{filteredSubmissions.length}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Documents Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Documento
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Aluno
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Curso
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    R.A
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Data Envio
                                </th>
                                {showActions && (
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                        Ações
                                    </th>
                                )}
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {filteredSubmissions.map((submission) => (
                                <tr key={submission.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            {getStatusIcon(submission.status)}
                                            <div className="ml-2">
                                                <div className="text-sm font-medium text-slate-900">
                                                    {submission.documentModel.name}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                        {submission.user.name}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                        {submission.user.course || "-"}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                        {submission.user.ra || "-"}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(submission.status)}`}>
                                            {getStatusText(submission.status)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                        {formatDate(submission.createdAt)}
                                    </td>
                                    {showActions && (
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={() => handleView(submission.id)}
                                                    className="text-blue-600 hover:text-blue-800"
                                                    title="Visualizar"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDownload(submission.id, submission.fileName)}
                                                    className="text-green-600 hover:text-green-800"
                                                    title="Baixar"
                                                >
                                                    <Download className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => openNotesModal(submission)}
                                                    className="text-yellow-600 hover:text-yellow-800"
                                                    title="Editar Status e Anotações"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Empty State */}
                {filteredSubmissions.length === 0 && (
                    <div className="text-center py-12">
                        <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-slate-900 mb-2">Nenhum documento encontrado</h3>
                        <p className="text-slate-500">Tente ajustar os filtros de busca.</p>
                    </div>
                )}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between">
                <p className="text-sm text-slate-700">
                    Mostrando <span className="font-medium">1</span> a <span className="font-medium">{filteredSubmissions.length}</span> de{" "}
                    <span className="font-medium">{filteredSubmissions.length}</span> resultados
                </p>
                <div className="flex space-x-2">
                    <button className="px-3 py-2 text-sm text-slate-500 bg-white border border-slate-300 rounded-lg hover:bg-slate-50">
                        Anterior
                    </button>
                    <button className="px-3 py-2 text-sm text-white bg-blue-600 border border-blue-600 rounded-lg">
                        1
                    </button>
                    <button className="px-3 py-2 text-sm text-slate-500 bg-white border border-slate-300 rounded-lg hover:bg-slate-50">
                        Próximo
                    </button>
                </div>
            </div>

            {/* Modal de Anotações */}
            {showNotesModal && selectedSubmission && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-slate-900">
                                Editar Status e Anotações
                            </h3>
                            <button
                                onClick={closeNotesModal}
                                className="text-slate-400 hover:text-slate-600"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Informações do Documento */}
                        <div className="bg-slate-50 rounded-lg p-4 mb-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-slate-600">Documento</p>
                                    <p className="font-medium text-slate-900">{selectedSubmission.documentModel.name}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-600">Aluno</p>
                                    <p className="font-medium text-slate-900">{selectedSubmission.user.name}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-600">Curso</p>
                                    <p className="font-medium text-slate-900">{selectedSubmission.user.course || "-"}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-slate-600">R.A</p>
                                    <p className="font-medium text-slate-900">{selectedSubmission.user.ra || "-"}</p>
                                </div>
                            </div>
                        </div>

                        {/* Formulário */}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Status do Documento
                                </label>
                                <select
                                    value={editStatus}
                                    onChange={(e) => setEditStatus(e.target.value)}
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="enviado">Enviado</option>
                                    <option value="em-analise">Em Análise</option>
                                    <option value="aprovado">Aprovado</option>
                                    <option value="reprovado">Reprovado</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">
                                    Anotações e Comentários
                                </label>
                                <textarea
                                    value={editNotes}
                                    onChange={(e) => setEditNotes(e.target.value)}
                                    placeholder="Adicione comentários sobre o documento, observações, correções necessárias, etc..."
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                    rows={4}
                                />
                                <p className="text-xs text-slate-500 mt-1">
                                    Use este campo para fornecer feedback detalhado ao aluno
                                </p>
                            </div>
                        </div>

                        {/* Botões */}
                        <div className="flex space-x-3 mt-6">
                            <button
                                onClick={closeNotesModal}
                                className="flex-1 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 transition-colors"
                            >
                                Cancelar
                            </button>
                            <button
                                onClick={saveEdit}
                                disabled={saving}
                                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                            >
                                {saving ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                                        Salvando...
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-4 h-4 mr-2" />
                                        Salvar Alterações
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
