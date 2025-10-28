"use client"

import { useState, useEffect } from "react"

export interface User {
    id: string
    name: string
    email: string
    ra?: string
    course?: string
    role: string
    roleId?: string
    status: string
    emailVerified: boolean
    lastLogin?: string
    createdAt: string
    updatedAt: string
}

export interface CreateUserData {
    name: string
    email: string
    password: string
    ra?: string
    course?: string
    role: string
    roleId?: string
}

export interface UpdateUserData {
    name?: string
    email?: string
    password?: string
    ra?: string
    course?: string
    role?: string
    roleId?: string
    status?: string
}

export interface LoginData {
    email: string
    password: string
}

export interface RegisterData {
    name: string
    email: string
    password: string
    ra?: string
    course?: string
    role: string
}

export interface AuthResponse {
    user: User
    token: string
}

export function useUsers() {
    const [users, setUsers] = useState<User[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [currentUser, setCurrentUser] = useState<User | null>(null)

    const fetchUsers = async () => {
        try {
            setLoading(true)
            setError(null)
            const response = await fetch("/api/users")
            
            if (!response.ok) {
                throw new Error("Erro ao carregar usuários")
            }
            
            const data = await response.json()
            setUsers(data)
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erro desconhecido")
        } finally {
            setLoading(false)
        }
    }

    const createUser = async (data: CreateUserData) => {
        try {
            setError(null)
            const response = await fetch("/api/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || "Erro ao criar usuário")
            }

            const newUser = await response.json()
            setUsers(prev => [newUser, ...prev])
            return newUser
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao criar usuário"
            setError(errorMessage)
            throw err
        }
    }

    const updateUser = async (id: string, data: UpdateUserData) => {
        try {
            setError(null)
            const response = await fetch(`/api/users/${id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || "Erro ao atualizar usuário")
            }

            const updatedUser = await response.json()
            setUsers(prev => 
                prev.map(u => u.id === id ? updatedUser : u)
            )
            return updatedUser
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao atualizar usuário"
            setError(errorMessage)
            throw err
        }
    }

    const deleteUser = async (id: string) => {
        try {
            setError(null)
            const response = await fetch(`/api/users/${id}`, {
                method: "DELETE",
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || "Erro ao excluir usuário")
            }

            setUsers(prev => prev.filter(u => u.id !== id))
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao excluir usuário"
            setError(errorMessage)
            throw err
        }
    }

    const login = async (data: LoginData): Promise<AuthResponse> => {
        try {
            setError(null)
            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || "Erro ao fazer login")
            }

            const authData = await response.json()
            
            // Salvar token no localStorage
            localStorage.setItem("token", authData.token)
            
            setCurrentUser(authData.user)
            return authData
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao fazer login"
            setError(errorMessage)
            throw err
        }
    }

    const register = async (data: RegisterData) => {
        try {
            setError(null)
            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || "Erro ao criar conta")
            }

            return await response.json()
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao criar conta"
            setError(errorMessage)
            throw err
        }
    }

    const logout = () => {
        localStorage.removeItem("token")
        setCurrentUser(null)
    }

    const getCurrentUser = async () => {
        try {
            const token = localStorage.getItem("token")
            if (!token) return null

            const response = await fetch("/api/auth/me", {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            })

            if (!response.ok) {
                localStorage.removeItem("token")
                return null
            }

            const user = await response.json()
            setCurrentUser(user)
            return user
        } catch (error) {
            localStorage.removeItem("token")
            return null
        }
    }

    const changePassword = async (currentPassword: string, newPassword: string) => {
        try {
            setError(null)
            const token = localStorage.getItem("token")
            if (!token) throw new Error("Não autenticado")

            const response = await fetch("/api/auth/change-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({ currentPassword, newPassword }),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || "Erro ao alterar senha")
            }

            return await response.json()
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Erro ao alterar senha"
            setError(errorMessage)
            throw err
        }
    }

    useEffect(() => {
        fetchUsers()
        getCurrentUser()
    }, [])

    return {
        users,
        loading,
        error,
        currentUser,
        fetchUsers,
        createUser,
        updateUser,
        deleteUser,
        login,
        register,
        logout,
        getCurrentUser,
        changePassword,
    }
}
