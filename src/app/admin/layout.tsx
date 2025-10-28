"use client"

import AdminNavbar from "@/components/AdminNavbar"
import ProtectedRoute from "@/components/ProtectedRoute"

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <ProtectedRoute requiredRole="admin">
            <div className="min-h-screen bg-slate-50">
                <AdminNavbar />
                <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {children}
                </main>
            </div>
        </ProtectedRoute>
    )
}
