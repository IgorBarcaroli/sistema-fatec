"use client"

import { useEffect, useState } from "react"
import { useModelos } from "./useModelos"

export interface AlunoDocumento {
    id: string
    name: string
    status: "entregue" | "pendente" | "nao-iniciado"
    submittedAt: string | null
    approvedAt: string | null
    feedback?: string
    modeloId?: string
    modeloName?: string
    filePath?: string
    fileName?: string
    submissionId?: string
}

interface Submission {
    id: string
    userId: string
    documentModelId: string
    fileName: string
    filePath: string
    fileSize: number
    mimeType: string
    status: string
    notes?: string
    createdAt: string
    updatedAt: string
    user: {
        id: string
        name: string
        email: string
    }
    documentModel: {
        id: string
        name: string
        type: string
    }
}

export function useAlunoDocumentos() {
    const [documentos, setDocumentos] = useState<AlunoDocumento[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const { data: modelosData, loading: modelosLoading } = useModelos()

    // Buscar submissions da API
    const fetchSubmissions = async () => {
        try {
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
            const submissions: Submission[] = await response.json()
            return submissions
        } catch (err) {
            console.error("Erro ao buscar submissions:", err)
            return []
        }
    }

    // Carregar documentos baseados nos modelos e submissions
    useEffect(() => {
        const loadDocumentos = async () => {
            if (!modelosData?.modelos) return

            try {
                setLoading(true)
                const submissions = await fetchSubmissions()
                
                // Mapear modelos para documentos
                const documentosBaseadosEmModelos = modelosData.modelos.map((modelo) => {
                    // Buscar submission correspondente
                    const submission = submissions.find(sub => sub.documentModelId === modelo.id)
                    
                    if (submission) {
                        return {
                            id: `doc-${modelo.id}`,
                            name: modelo.name,
                            status: submission.status === "aprovado" ? "entregue" as const : 
                                   submission.status === "enviado" ? "pendente" as const : "nao-iniciado" as const,
                            submittedAt: submission.createdAt.split('T')[0],
                            approvedAt: submission.status === "aprovado" ? submission.updatedAt.split('T')[0] : null,
                            feedback: submission.notes || undefined,
                            modeloId: modelo.id,
                            modeloName: modelo.name,
                            filePath: submission.filePath,
                            fileName: submission.fileName,
                            submissionId: submission.id
                        }
                    }

                    // Criar documento não iniciado
                    return {
                        id: `doc-${modelo.id}`,
                        name: modelo.name,
                        status: "nao-iniciado" as const,
                        submittedAt: null,
                        approvedAt: null,
                        modeloId: modelo.id,
                        modeloName: modelo.name
                    }
                })

                setDocumentos(documentosBaseadosEmModelos)
            } catch (err) {
                setError(err instanceof Error ? err.message : "Erro ao carregar documentos")
            } finally {
                setLoading(false)
            }
        }

        loadDocumentos()
    }, [modelosData])

    const uploadDocument = async (modeloId: string, file: File) => {
        try {
            setLoading(true)
            setError(null)

            const token = localStorage.getItem("token")
            
            if (!token) {
                throw new Error("Token não encontrado")
            }

            const formData = new FormData()
            formData.append("documentModelId", modeloId)
            formData.append("file", file)

            const response = await fetch("/api/submissions", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`
                },
                body: formData
            })

            if (!response.ok) {
                const errorData = await response.json()
                console.log("Erro ao enviar documento", errorData.error)
                throw new Error(errorData.error || "Erro ao enviar documento")
            }

            const submission: Submission = await response.json()

            // Atualizar o documento na lista
            const updatedDocumentos = documentos.map(doc => 
                doc.modeloId === modeloId 
                    ? {
                        ...doc,
                        status: "pendente" as const,
                        submittedAt: submission.createdAt.split('T')[0],
                        fileName: submission.fileName,
                        filePath: submission.filePath,
                        submissionId: submission.id
                    }
                    : doc
            )
            
            setDocumentos(updatedDocumentos)
            return true
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao fazer upload"
            setError(errorMessage)
            throw err
        } finally {
            setLoading(false)
        }
    }

    const downloadDocument = async (documentoId: string) => {
        try {
            const documento = documentos.find(doc => doc.id === documentoId)
            if (!documento || !documento.submissionId) {
                throw new Error("Documento não encontrado")
            }

            const token = localStorage.getItem("token")
            
            if (!token) {
                throw new Error("Token não encontrado")
            }

            // Fazer download via API
            const response = await fetch(`/api/submissions/${documento.submissionId}/download`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            })
            
            if (!response.ok) {
                throw new Error("Erro ao baixar arquivo")
            }

            // Get the signed URL from the response
            const data = await response.json()
            const downloadUrl = data.downloadUrl

            if (!downloadUrl) {
                throw new Error("URL de download não encontrada")
            }

            // Open the signed URL for download
            const link = document.createElement('a')
            link.href = downloadUrl
            link.download = documento.fileName || documento.name
            link.target = '_blank'
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao fazer download"
            setError(errorMessage)
            throw err
        }
    }

    const viewDocument = async (documentoId: string) => {
        try {
            const documento = documentos.find(doc => doc.id === documentoId)
            if (!documento || !documento.submissionId) {
                throw new Error("Documento não encontrado")
            }

            // Get signed URL for viewing
            const response = await fetch(`/api/submissions/${documento.submissionId}/view`, {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            })
            
            if (!response.ok) {
                throw new Error("Erro ao obter URL de visualização")
            }

            const data = await response.json()
            const viewUrl = data.viewUrl

            if (!viewUrl) {
                throw new Error("URL de visualização não encontrada")
            }

            // Open the signed URL in new tab
            window.open(viewUrl, '_blank')
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao visualizar documento"
            setError(errorMessage)
            throw err
        }
    }

    const deleteDocument = async (documentoId: string) => {
        try {
            setLoading(true)
            setError(null)

            const documento = documentos.find(doc => doc.id === documentoId)
            if (!documento || !documento.submissionId) {
                throw new Error("Documento não encontrado")
            }

            const token = localStorage.getItem("token")
            
            if (!token) {
                throw new Error("Token não encontrado")
            }

            // Excluir via API
            const response = await fetch(`/api/submissions/${documento.submissionId}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || "Erro ao excluir documento")
            }

            // Atualizar o documento na lista (voltar para "não iniciado")
            const updatedDocumentos = documentos.map(doc => 
                doc.id === documentoId 
                    ? {
                        ...doc,
                        status: "nao-iniciado" as const,
                        submittedAt: null,
                        approvedAt: null,
                        feedback: undefined,
                        fileName: undefined,
                        filePath: undefined,
                        submissionId: undefined
                    }
                    : doc
            )
            
            setDocumentos(updatedDocumentos)
            return true
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao excluir documento"
            setError(errorMessage)
            throw err
        } finally {
            setLoading(false)
        }
    }

    const getDocumentosByStatus = (status: string) => {
        return documentos.filter(doc => doc.status === status)
    }

    const getDocumentosByModelo = (modeloId: string) => {
        return documentos.filter(doc => doc.modeloId === modeloId)
    }

    return {
        documentos,
        loading: loading || modelosLoading,
        error,
        uploadDocument,
        downloadDocument,
        viewDocument,
        deleteDocument,
        getDocumentosByStatus,
        getDocumentosByModelo,
        refreshData: async () => {
            setLoading(true)
            try {
                const submissions = await fetchSubmissions()
                
                if (modelosData?.modelos) {
                    const documentosBaseadosEmModelos = modelosData.modelos.map((modelo) => {
                        const submission = submissions.find(sub => sub.documentModelId === modelo.id)
                        
                        if (submission) {
                            return {
                                id: `doc-${modelo.id}`,
                                name: modelo.name,
                                status: submission.status === "aprovado" ? "entregue" as const : 
                                       submission.status === "enviado" ? "pendente" as const : "nao-iniciado" as const,
                                submittedAt: submission.createdAt.split('T')[0],
                                approvedAt: submission.status === "aprovado" ? submission.updatedAt.split('T')[0] : null,
                                feedback: submission.notes || undefined,
                                modeloId: modelo.id,
                                modeloName: modelo.name,
                                filePath: submission.filePath,
                                fileName: submission.fileName,
                                submissionId: submission.id
                            }
                        }

                        return {
                            id: `doc-${modelo.id}`,
                            name: modelo.name,
                            status: "nao-iniciado" as const,
                            submittedAt: null,
                            approvedAt: null,
                            modeloId: modelo.id,
                            modeloName: modelo.name
                        }
                    })

                    setDocumentos(documentosBaseadosEmModelos)
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Erro ao recarregar dados")
            } finally {
                setLoading(false)
            }
        }
    }
}
