"use client"

import { useEffect } from "react"
import { useAuth } from "@/hooks/useAuth"

interface ProtectedRouteProps {
    children: React.ReactNode
    requiredRole?: string
    fallback?: React.ReactNode
}

export default function ProtectedRoute({ 
    children, 
    requiredRole, 
    fallback = (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-slate-600">Verificando permissões...</p>
            </div>
        </div>
    )
}: ProtectedRouteProps) {
    const { user, isLoading, requireAuth } = useAuth()

    useEffect(() => {
        if (!isLoading) {
            requireAuth(requiredRole)
        }
    }, [isLoading, requireAuth, requiredRole])

    if (isLoading) {
        return <>{fallback}</>
    }

    if (!user) {
        return <>{fallback}</>
    }

    if (requiredRole && user.role !== requiredRole) {
        return <>{fallback}</>
    }

    return <>{children}</>
}
