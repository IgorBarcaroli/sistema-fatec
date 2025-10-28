"use client"

import { useAlunoDocumentos } from "@/hooks/useAlunoDocumentos"
import { Modelo, useModelos } from "@/hooks/useModelos"
import { AlertCircle, CheckCircle, Clock, Download, FileText, Search, Trash2, Upload, X } from "lucide-react"
import { useState } from "react"

interface AlunoDocumentosPageProps {
    showActions?: boolean
    showStats?: boolean
}

export default function AlunoDocumentosPage({ showActions = true, showStats = true }: AlunoDocumentosPageProps) {
    const [searchTerm, setSearchTerm] = useState("")
    const [statusFilter, setStatusFilter] = useState("")
    const [showUploadModal, setShowUploadModal] = useState(false)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [selectedModelo, setSelectedModelo] = useState<Modelo | null>(null)
    const [documentToDelete, setDocumentToDelete] = useState<string | null>(null)
    const [uploadFile, setUploadFile] = useState<File | null>(null)
    const [uploading, setUploading] = useState(false)
    const [deleting, setDeleting] = useState(false)

    const { data: modelosData } = useModelos()
    const { 
        documentos: alunoDocumentos, 
        loading, 
        error, 
        uploadDocument, 
        downloadDocument, 
        viewDocument,
        deleteDocument 
    } = useAlunoDocumentos()

    const filteredDocumentos = alunoDocumentos.filter(doc => {
        const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesStatus  = statusFilter === "" || doc.status === statusFilter
        return matchesSearch && matchesStatus
    })

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "entregue":
                return <CheckCircle className="w-4 h-4 text-green-500" />
            case "pendente":
                return <Clock className="w-4 h-4 text-yellow-500" />
            case "nao-iniciado":
                return <AlertCircle className="w-4 h-4 text-gray-400" />
            default:
                return <AlertCircle className="w-4 h-4 text-gray-400" />
        }
    }

    const getStatusText = (status: string) => {
        switch (status) {
            case "entregue":
                return "Entregue"
            case "pendente":
                return "Pendente"
            case "nao-iniciado":
                return "Não Iniciado"
            default:
                return "Desconhecido"
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case "entregue":
                return "bg-green-100 text-green-800"
            case "pendente":
                return "bg-yellow-100 text-yellow-800"
            case "nao-iniciado":
                return "bg-gray-100 text-gray-800"
            default:
                return "bg-gray-100 text-gray-800"
        }
    }

    const formatDate = (date: string | null) => {
        if (!date) return "-"
        return new Date(date).toLocaleDateString("pt-BR")
    }

    const handleUploadDocument = async () => {
        if (!selectedModelo || !uploadFile) return

        setUploading(true)
        try {
            await uploadDocument(selectedModelo.id, uploadFile)
            setShowUploadModal(false)
            setSelectedModelo(null)
            setUploadFile(null)
        } catch (error) {
            console.error("Erro ao fazer upload:", error)
        } finally {
            setUploading(false)
        }
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setUploadFile(file)
        }
    }

    const openUploadModal = (modelo: Modelo) => {
        setSelectedModelo(modelo)
        setShowUploadModal(true)
    }

    const handleDeleteDocument = (documentoId: string) => {
        setDocumentToDelete(documentoId)
        setShowDeleteModal(true)
    }

    const confirmDeleteDocument = async () => {
        if (!documentToDelete) return

        setDeleting(true)
        try {
            await deleteDocument(documentToDelete)
            setShowDeleteModal(false)
            setDocumentToDelete(null)
        } catch (error) {
            console.error("Erro ao excluir documento:", error)
        } finally {
            setDeleting(false)
        }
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
                            placeholder="Buscar documentos..."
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
                        <option value="entregue">Entregue</option>
                        <option value="pendente">Pendente</option>
                        <option value="nao-iniciado">Não Iniciado</option>
                    </select>
                    {showActions && (
                        <button 
                            onClick={() => setShowUploadModal(true)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                        >
                            <Upload className="w-4 h-4 mr-2" />
                            Novo Documento
                        </button>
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
                                <p className="text-sm text-slate-600">Entregues</p>
                                <p className="text-2xl font-bold text-slate-900">
                                    {alunoDocumentos.filter(d => d.status === "entregue").length}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                        <div className="flex items-center">
                            <Clock className="w-8 h-8 text-yellow-500 mr-3" />
                            <div>
                                <p className="text-sm text-slate-600">Pendentes</p>
                                <p className="text-2xl font-bold text-slate-900">
                                    {alunoDocumentos.filter(d => d.status === "pendente").length}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                        <div className="flex items-center">
                            <AlertCircle className="w-8 h-8 text-gray-400 mr-3" />
                            <div>
                                <p className="text-sm text-slate-600">Não Iniciados</p>
                                <p className="text-2xl font-bold text-slate-900">
                                    {alunoDocumentos.filter(d => d.status === "nao-iniciado").length}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
                        <div className="flex items-center">
                            <FileText className="w-8 h-8 text-blue-500 mr-3" />
                            <div>
                                <p className="text-sm text-slate-600">Total</p>
                                <p className="text-2xl font-bold text-slate-900">{alunoDocumentos.length}</p>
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
                                    Modelo
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Data de Envio
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Data de Aprovação
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Feedback
                                </th>
                                {showActions && (
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                        Ações
                                    </th>
                                )}
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {filteredDocumentos.map((doc) => (
                                <tr key={doc.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            {getStatusIcon(doc.status)}
                                            <span className="ml-2 text-sm font-medium text-slate-900">
                                                {doc.name}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <FileText className="w-4 h-4 text-slate-400 mr-2" />
                                            <span className="text-sm text-slate-600">
                                                {doc.modeloName || "N/A"}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(doc.status)}`}>
                                            {getStatusText(doc.status)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                        {formatDate(doc.submittedAt)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                        {formatDate(doc.approvedAt)}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-500 max-w-xs">
                                        <p className="truncate">{doc.feedback || "-"}</p>
                                    </td>
                                    {showActions && (
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                            <div className="flex space-x-2">
                                                {doc.status !== "nao-iniciado" && (
                                                    <>
                                                        <button 
                                                            onClick={() => downloadDocument(doc.id)}
                                                            className="text-green-600 hover:text-green-800" 
                                                            title="Baixar documento"
                                                        >
                                                            <Download className="w-4 h-4" />
                                                        </button>
                                                        <button 
                                                            onClick={() => handleDeleteDocument(doc.id)}
                                                            className="text-red-600 hover:text-red-800" 
                                                            title="Excluir documento"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </>
                                                )}
                                                {doc.status === "nao-iniciado" && (
                                                    <button 
                                                        onClick={() => {
                                                            const modelo = modelosData?.modelos.find(m => m.id === doc.modeloId)
                                                            if (modelo) openUploadModal(modelo)
                                                        }}
                                                        className="px-3 py-1 bg-blue-600 text-white text-xs rounded-lg hover:bg-blue-700 transition-colors"
                                                    >
                                                        Enviar
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Empty State */}
                {filteredDocumentos.length === 0 && (
                    <div className="text-center py-12">
                        <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-slate-900 mb-2">Nenhum documento encontrado</h3>
                        <p className="text-slate-500">Tente ajustar os filtros de busca.</p>
                    </div>
                )}
            </div>

            {/* Upload Modal */}
            {showUploadModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4">
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-slate-900">
                                    Enviar Documento
                                </h3>
                                <button
                                    onClick={() => {
                                        setShowUploadModal(false)
                                        setSelectedModelo(null)
                                        setUploadFile(null)
                                    }}
                                    className="text-slate-400 hover:text-slate-600"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {selectedModelo ? (
                                <div className="space-y-4">
                                    <div className="bg-slate-50 rounded-lg p-4">
                                        <h4 className="font-medium text-slate-900">{selectedModelo.name}</h4>
                                        <p className="text-sm text-slate-600">{selectedModelo.type}</p>
                                        {selectedModelo.description && (
                                            <p className="text-sm text-slate-500 mt-2">{selectedModelo.description}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-2">
                                            Selecionar arquivo
                                        </label>
                                        <input
                                            type="file"
                                            accept=".pdf,.doc,.docx"
                                            onChange={handleFileChange}
                                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                        {uploadFile && (
                                            <p className="text-sm text-slate-600 mt-2">
                                                Arquivo selecionado: {uploadFile.name}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex space-x-3">
                                        <button
                                            onClick={() => {
                                                setShowUploadModal(false)
                                                setSelectedModelo(null)
                                                setUploadFile(null)
                                            }}
                                            className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                                        >
                                            Cancelar
                                        </button>
                                        <button
                                            onClick={handleUploadDocument}
                                            disabled={!uploadFile || uploading}
                                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                                        >
                                            {uploading ? (
                                                <>
                                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                                                    Enviando...
                                                </>
                                            ) : (
                                                <>
                                                    <Upload className="w-4 h-4 mr-2" />
                                                    Enviar
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <p className="text-slate-600">Selecione o modelo de documento que deseja enviar:</p>
                                    
                                    {modelosData?.modelosObrigatorios && modelosData.modelosObrigatorios.length > 0 && (
                                        <div>
                                            <h4 className="font-medium text-slate-900 mb-2">📋 Documentos Obrigatórios</h4>
                                            <div className="space-y-2">
                                                {modelosData.modelosObrigatorios.map((modelo) => (
                                                    <button
                                                        key={modelo.id}
                                                        onClick={() => setSelectedModelo(modelo)}
                                                        className="w-full text-left p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                                                    >
                                                        <div className="flex items-center">
                                                            <FileText className="w-4 h-4 text-red-500 mr-3" />
                                                            <div>
                                                                <p className="font-medium text-slate-900">{modelo.name}</p>
                                                                <p className="text-sm text-slate-500">{modelo.type}</p>
                                                            </div>
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {modelosData?.modelosOpcionais && modelosData.modelosOpcionais.length > 0 && (
                                        <div>
                                            <h4 className="font-medium text-slate-900 mb-2">📄 Documentos Opcionais</h4>
                                            <div className="space-y-2">
                                                {modelosData.modelosOpcionais.map((modelo) => (
                                                    <button
                                                        key={modelo.id}
                                                        onClick={() => setSelectedModelo(modelo)}
                                                        className="w-full text-left p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                                                    >
                                                        <div className="flex items-center">
                                                            <FileText className="w-4 h-4 text-blue-500 mr-3" />
                                                            <div>
                                                                <p className="font-medium text-slate-900">{modelo.name}</p>
                                                                <p className="text-sm text-slate-500">{modelo.type}</p>
                                                            </div>
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {showDeleteModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl shadow-xl max-w-md w-full mx-4">
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-slate-900">
                                    Excluir Documento
                                </h3>
                                <button
                                    onClick={() => {
                                        setShowDeleteModal(false)
                                        setDocumentToDelete(null)
                                    }}
                                    className="text-slate-400 hover:text-slate-600"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center">
                                    <AlertCircle className="w-5 h-5 text-red-500 mr-3" />
                                    <p className="text-slate-700">
                                        Tem certeza que deseja excluir este documento? Esta ação não pode ser desfeita.
                                    </p>
                                </div>

                                <div className="flex space-x-3">
                                    <button
                                        onClick={() => {
                                            setShowDeleteModal(false)
                                            setDocumentToDelete(null)
                                        }}
                                        className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        onClick={confirmDeleteDocument}
                                        disabled={deleting}
                                        className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                                    >
                                        {deleting ? (
                                            <>
                                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                                                Excluindo...
                                            </>
                                        ) : (
                                            <>
                                                <Trash2 className="w-4 h-4 mr-2" />
                                                Excluir
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
