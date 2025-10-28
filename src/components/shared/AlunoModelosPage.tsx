"use client"

import { useModelos } from "@/hooks/useModelos"
import { AlertCircle, Download, Eye, FileText, Loader2, RefreshCw, Search } from "lucide-react"
import { useState } from "react"

interface AlunoModelosPageProps {
    title?: string
    description?: string
}

export default function AlunoModelosPage({
    title = "Modelos de Documentos",
    description = "Baixe os modelos necessários para seu estágio"
}: AlunoModelosPageProps) {
    const [searchTerm, setSearchTerm] = useState("")
    const { data, loading, error, downloadModelo, refreshData } = useModelos()

    // Loading state
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="flex flex-col items-center">
                    <Loader2 className="w-8 h-8 animate-spin text-blue-600 mb-4" />
                    <p className="text-slate-600">Carregando modelos...</p>
                </div>
            </div>
        )
    }

    // Error state
    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <AlertCircle className="w-5 h-5 text-red-400 mr-3" />
                        <div>
                            <h3 className="text-sm font-medium text-red-800">Erro ao carregar modelos</h3>
                            <p className="text-sm text-red-700 mt-1">{error}</p>
                        </div>
                    </div>
                    <button
                        onClick={refreshData}
                        className="flex items-center text-red-600 hover:text-red-800"
                    >
                        <RefreshCw className="w-4 h-4 mr-1" />
                        Tentar novamente
                    </button>
                </div>
            </div>
        )
    }

    if (!data) {
        return (
            <div className="text-center py-8">
                <p className="text-slate-600">Nenhum modelo disponível</p>
            </div>
        )
    }

    const filteredModelos = data.modelos.filter(modelo =>
        modelo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (modelo.description && modelo.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
        modelo.type.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const requiredModelos = data.modelosObrigatorios.filter(modelo =>
        modelo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (modelo.description && modelo.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
        modelo.type.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const optionalModelos = data.modelosOpcionais.filter(modelo =>
        modelo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (modelo.description && modelo.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
        modelo.type.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const handleDownload = async (modeloId: string, fileName: string) => {
        try {
            await downloadModelo(modeloId, fileName)
        } catch (error) {
            console.error("Erro ao fazer download:", error)
        }
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
                <p className="text-slate-600 mt-2">{description}</p>
            </div>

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

            {/* Required Models */}
            {requiredModelos.length > 0 && (
                <div>
                    <h2 className="text-xl font-semibold text-slate-900 mb-4">📋 Documentos Obrigatórios</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {requiredModelos.map((modelo) => (
                            <div key={modelo.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow relative">
                                <div className="absolute top-3 right-3">
                                    <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-semibold">
                                        Obrigatório
                                    </span>
                                </div>

                                <div className="flex items-start mb-4">
                                    <div className="p-2 bg-red-100 rounded-lg mr-3">
                                        <FileText className="w-5 h-5 text-red-600" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-slate-900">{modelo.name}</h3>
                                        <p className="text-sm text-slate-500">{modelo.type}</p>
                                    </div>
                                </div>

                                {modelo.description && (
                                    <p className="text-sm text-slate-600 mb-4">{modelo.description}</p>
                                )}

                                <div className="space-y-2 mb-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Versão:</span>
                                        <span className="font-medium">{modelo.version}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Downloads:</span>
                                        <span className="font-medium">{modelo.downloads}</span>
                                    </div>
                                    {modelo.fileSize && (
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500">Tamanho:</span>
                                            <span className="font-medium">{(modelo.fileSize / 1024).toFixed(1)} KB</span>
                                        </div>
                                    )}
                                </div>

                                <div className="flex space-x-2">
                                    <button
                                        className="flex-1 bg-slate-100 text-slate-700 px-3 py-2 rounded-lg hover:bg-slate-200 transition-colors flex items-center justify-center text-sm"
                                        disabled
                                    >
                                        <Eye className="w-4 h-4 mr-1" />
                                        Visualizar
                                    </button>
                                    <button
                                        onClick={() => handleDownload(modelo.id, modelo.fileName || modelo.name)}
                                        className="flex-1 bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center text-sm"
                                    >
                                        <Download className="w-4 h-4 mr-1" />
                                        Baixar
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Optional Models */}
            {optionalModelos.length > 0 && (
                <div>
                    <h2 className="text-xl font-semibold text-slate-900 mb-4">📄 Documentos Opcionais</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {optionalModelos.map((modelo) => (
                            <div key={modelo.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow relative">
                                <div className="absolute top-3 right-3">
                                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-semibold">
                                        Opcional
                                    </span>
                                </div>

                                <div className="flex items-start mb-4">
                                    <div className="p-2 bg-blue-100 rounded-lg mr-3">
                                        <FileText className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-slate-900">{modelo.name}</h3>
                                        <p className="text-sm text-slate-500">{modelo.type}</p>
                                    </div>
                                </div>

                                {modelo.description && (
                                    <p className="text-sm text-slate-600 mb-4">{modelo.description}</p>
                                )}

                                <div className="space-y-2 mb-4">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Versão:</span>
                                        <span className="font-medium">{modelo.version}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Downloads:</span>
                                        <span className="font-medium">{modelo.downloads}</span>
                                    </div>
                                    {modelo.fileSize && (
                                        <div className="flex justify-between text-sm">
                                            <span className="text-slate-500">Tamanho:</span>
                                            <span className="font-medium">{(modelo.fileSize / 1024).toFixed(1)} KB</span>
                                        </div>
                                    )}
                                </div>

                                <div className="flex space-x-2">
                                    <button
                                        onClick={() => handleDownload(modelo.id, modelo.fileName || modelo.name)}
                                        className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center text-sm"
                                    >
                                        <Download className="w-4 h-4 mr-1" />
                                        Baixar
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Empty State */}
            {filteredModelos.length === 0 && searchTerm && (
                <div className="text-center py-12">
                    <FileText className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900 mb-2">Nenhum modelo encontrado</h3>
                    <p className="text-slate-500">Tente ajustar os filtros de busca.</p>
                </div>
            )}

            {/* No Models State */}
            {data.modelos.length === 0 && (
                <div className="text-center py-12">
                    <FileText className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900 mb-2">Nenhum modelo disponível</h3>
                    <p className="text-slate-500">Os modelos serão adicionados em breve.</p>
                </div>
            )}

            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-3">📝 Instruções</h3>
                <ul className="space-y-2 text-blue-800 text-sm">
                    <li className="flex items-start">
                        <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full mr-2 mt-0.5">Obrigatório</span>
                        <span>Documentos obrigatórios devem ser preenchidos e enviados</span>
                    </li>
                    <li className="flex items-start">
                        <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full mr-2 mt-0.5">Opcional</span>
                        <span>Documentos opcionais podem ser utilizados conforme necessidade</span>
                    </li>
                    <li className="flex items-start">
                        <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-full mr-2 mt-0.5">Baixar</span>
                        <span>Baixe o modelo, preencha com suas informações e envie através da seção "Meus Documentos"</span>
                    </li>
                </ul>
            </div>
        </div>
    )
}
