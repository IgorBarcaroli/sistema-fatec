"use client"

import { useState, useEffect } from "react"

export interface Permission {
    id: string
    name: string
    description: string
    category: string
    roles: string[]
    status: string
    createdAt: string
    updatedAt: string
}

export interface CreatePermissionData {
    name: string
    description: string
    category: string
    roles: string[]
    status?: string
}

export interface UpdatePermissionData {
    name?: string
    description?: string
    category?: string
    roles?: string[]
    status?: string
}

export function usePermissions() {
    const [permissions, setPermissions] = useState<Permission[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchPermissions = async () => {
        try {
            setLoading(true)
            setError(null)
            const response = await fetch("/api/permissions")
            
            if (!response.ok) {
                throw new Error("Erro ao carregar permissões")
            }
            
            const data = await response.json()
            setPermissions(data)
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erro desconhecido")
        } finally {
            setLoading(false)
        }
    }

    const createPermission = async (data: CreatePermissionData) => {
        try {
            setError(null)
            const response = await fetch("/api/permissions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || "Erro ao criar permissão")
            }

            const newPermission = await response.json()
            setPermissions(prev => [newPermission, ...prev])
            return newPermission
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao criar permissão"
            setError(errorMessage)
            throw err
        }
    }

    const updatePermission = async (id: string, data: UpdatePermissionData) => {
        try {
            setError(null)
            const response = await fetch(`/api/permissions/${id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || "Erro ao atualizar permissão")
            }

            const updatedPermission = await response.json()
            setPermissions(prev => 
                prev.map(p => p.id === id ? updatedPermission : p)
            )
            return updatedPermission
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao atualizar permissão"
            setError(errorMessage)
            throw err
        }
    }

    const deletePermission = async (id: string) => {
        try {
            setError(null)
            const response = await fetch(`/api/permissions/${id}`, {
                method: "DELETE",
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || "Erro ao excluir permissão")
            }

            setPermissions(prev => prev.filter(p => p.id !== id))
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao excluir permissão"
            setError(errorMessage)
            throw err
        }
    }

    useEffect(() => {
        fetchPermissions()
    }, [])

    return {
        permissions,
        loading,
        error,
        fetchPermissions,
        createPermission,
        updatePermission,
        deletePermission,
    }
}

