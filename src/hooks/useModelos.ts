"use client"

import { useState, useEffect } from "react"

export interface Modelo {
    id: string
    name: string
    description?: string
    type: string
    version: string
    downloads: number
    fileName?: string
    filePath?: string
    fileSize?: number
    mimeType?: string
    createdAt: string
    updatedAt: string
}

export interface ModelosData {
    modelos: Modelo[]
    modelosObrigatorios: Modelo[]
    modelosOpcionais: Modelo[]
    total: number
}

export function useModelos() {
    const [data, setData] = useState<ModelosData | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchModelos = async () => {
        try {
            setLoading(true)
            setError(null)
            
            const token = localStorage.getItem("token")
            
            if (!token) {
                throw new Error("Token não encontrado")
            }

            const response = await fetch("/api/documentos/modelos", {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            })
            
            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || "Erro ao carregar modelos")
            }

            const modelosData = await response.json()
            setData(modelosData)
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao carregar modelos"
            setError(errorMessage)
            console.error("Erro ao carregar modelos:", err)
        } finally {
            setLoading(false)
        }
    }

    const downloadModelo = async (modeloId: string, fileName: string) => {
        try {
            const token = localStorage.getItem("token")
            
            if (!token) {
                throw new Error("Token não encontrado")
            }

            const response = await fetch(`/api/documentos/${modeloId}/download`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || "Erro ao fazer download")
            }

            // Get the signed URL from the response
            const data = await response.json()
            const downloadUrl = data.downloadUrl

            if (!downloadUrl) {
                throw new Error("URL de download não encontrada")
            }

            // Open the signed URL in a new tab for download
            const link = document.createElement("a")
            link.href = downloadUrl
            link.download = `${fileName}.pdf`
            link.target = "_blank"
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)

            // Atualizar contador local
            if (data) {
                const updatedModelos = data.modelos.map((modelo: Modelo) => 
                    modelo.id === modeloId 
                        ? { ...modelo, downloads: modelo.downloads + 1 }
                        : modelo
                )
                
                const updatedObrigatorios = data.modelosObrigatorios.map((modelo: Modelo) => 
                    modelo.id === modeloId 
                        ? { ...modelo, downloads: modelo.downloads + 1 }
                        : modelo
                )
                
                const updatedOpcionais = data.modelosOpcionais.map((modelo: Modelo) => 
                    modelo.id === modeloId 
                        ? { ...modelo, downloads: modelo.downloads + 1 }
                        : modelo
                )

                setData({
                    modelos: updatedModelos,
                    modelosObrigatorios: updatedObrigatorios,
                    modelosOpcionais: updatedOpcionais,
                    total: data.total
                })
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao fazer download"
            setError(errorMessage)
            console.error("Erro ao fazer download:", err)
        }
    }

    const refreshData = () => {
        fetchModelos()
    }

    useEffect(() => {
        fetchModelos()
    }, [])

    return {
        data,
        loading,
        error,
        downloadModelo,
        refreshData
    }
}

