"use client"

import { useState, useEffect } from "react"

export interface Role {
    id: string
    name: string
    description: string
    status: string
    createdAt: string
    updatedAt: string
}

export interface CreateRoleData {
    name: string
    description: string
    status?: string
}

export interface UpdateRoleData {
    name?: string
    description?: string
    status?: string
}

export function useRoles() {
    const [roles, setRoles] = useState<Role[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchRoles = async () => {
        try {
            setLoading(true)
            setError(null)
            const res = await fetch("/api/roles")
            if (!res.ok) throw new Error("Erro ao carregar cargos")
            const data = await res.json()
            setRoles(data)
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erro ao carregar cargos")
        } finally {
            setLoading(false)
        }
    }

    const createRole = async (data: CreateRoleData) => {
        try {
            const res = await fetch("/api/roles", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            })
            if (!res.ok) throw new Error("Erro ao criar cargo")
            const newRole = await res.json()
            setRoles(prev => [newRole, ...prev])
            return newRole
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erro ao criar cargo")
            throw err
        }
    }

    const updateRole = async (id: string, data: UpdateRoleData) => {
        try {
            const res = await fetch(`/api/roles/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            })
            if (!res.ok) throw new Error("Erro ao atualizar cargo")
            const updatedRole = await res.json()
            setRoles(prev => prev.map(role => role.id === id ? updatedRole : role))
            return updatedRole
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erro ao atualizar cargo")
            throw err
        }
    }

    const deleteRole = async (id: string) => {
        try {
            const res = await fetch(`/api/roles/${id}`, {
                method: "DELETE"
            })
            if (!res.ok) throw new Error("Erro ao remover cargo")
            setRoles(prev => prev.filter(role => role.id !== id))
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erro ao remover cargo")
            throw err
        }
    }

    useEffect(() => {
        fetchRoles()
    }, [])

    return { 
        roles, 
        loading, 
        error, 
        fetchRoles, 
        createRole, 
        updateRole, 
        deleteRole 
    }
}
