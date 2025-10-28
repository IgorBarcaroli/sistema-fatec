"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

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
    lastLogin: string
}

export function useAuth() {
    const [user, setUser] = useState<User | null>(null)
    const [token, setToken] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        // Verificar se há dados salvos no localStorage
        const savedUser = localStorage.getItem("user")
        const savedToken = localStorage.getItem("token")

        if (savedUser && savedToken) {
            try {
                setUser(JSON.parse(savedUser))
                setToken(savedToken)
            } catch (error) {
                console.error("Erro ao carregar dados do usuário:", error)
                // Limpar dados inválidos
                localStorage.removeItem("user")
                localStorage.removeItem("token")
            }
        }
        setIsLoading(false)
    }, [])

    const login = (userData: User, userToken: string) => {
        setUser(userData)
        setToken(userToken)
        localStorage.setItem("user", JSON.stringify(userData))
        localStorage.setItem("token", userToken)
    }

    const logout = () => {
        setUser(null)
        setToken(null)
        localStorage.removeItem("user")
        localStorage.removeItem("token")
        router.push("/login")
    }

    const requireAuth = (requiredRole?: string) => {
        if (!user || !token) {
            router.push("/login")
            return false
        }

        if (requiredRole && user.role !== requiredRole) {
            // Redirecionar para a página apropriada baseada no role do usuário
            switch (user.role) {
                case "admin":
                    router.push("/admin")
                    break
                case "coordenador":
                    router.push("/coordenador")
                    break
                case "aluno":
                    router.push("/aluno")
                    break
                default:
                    router.push("/")
                    break
            }
            return false
        }

        return true
    }

    return {
        user,
        token,
        isLoading,
        login,
        logout,
        requireAuth,
        isAuthenticated: !!user && !!token
    }
}
