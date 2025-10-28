"use client"

import AlunoNavbar from "@/components/AlunoNavbar"
import ProtectedRoute from "@/components/ProtectedRoute"

export default function AlunoLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <ProtectedRoute requiredRole="aluno">
            <div className="min-h-screen bg-slate-50">
                <AlunoNavbar />
                <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {children}
                </main>
            </div>
        </ProtectedRoute>
    )
}
