"use client"

import { useState, useEffect } from "react"

export interface AlunoInfo {
    id: string
    name: string
    email: string
    ra?: string
    course?: string
    status: string
    lastLogin?: string
    createdAt: string
}

export interface Estatisticas {
    totalDocumentos: number
    documentosEnviados: number
    documentosEmAnalise: number
    documentosAprovados: number
    documentosReprovados: number
    progressoDocumentos: number
}

export interface AtividadeRecente {
    id: string
    document: string
    status: string
    date: string
    type: "success" | "error" | "pending" | "neutral"
}

export interface ModeloDocumento {
    id: string
    name: string
    description?: string
    type: string
    version: string
    downloads: number
}

export interface DashboardData {
    aluno: AlunoInfo
    estatisticas: Estatisticas
    atividadesRecentes: AtividadeRecente[]
    modelosDisponiveis: ModeloDocumento[]
    totalModelos: number
}

export function useAlunoDashboard() {
    const [data, setData] = useState<DashboardData | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchDashboardData = async () => {
        try {
            setLoading(true)
            setError(null)
            
            const token = localStorage.getItem("token")
            
            if (!token) {
                throw new Error("Token não encontrado")
            }

            const response = await fetch("/api/aluno/dashboard", {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            })
            
            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || "Erro ao carregar dashboard")
            }

            const dashboardData = await response.json()
            setData(dashboardData)
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao carregar dados do dashboard"
            setError(errorMessage)
            console.error("Erro ao carregar dashboard:", err)
        } finally {
            setLoading(false)
        }
    }

    const refreshData = () => {
        fetchDashboardData()
    }

    useEffect(() => {
        fetchDashboardData()
    }, [])

    return {
        data,
        loading,
        error,
        refreshData
    }
}
