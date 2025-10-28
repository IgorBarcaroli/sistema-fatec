"use client"

import CoordNavbar from "@/components/CoordNavbar"
import ProtectedRoute from "@/components/ProtectedRoute"

export default function CoordenadorLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <ProtectedRoute requiredRole="coordenador">
            <div className="min-h-screen bg-slate-50">
                <CoordNavbar />
                <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {children}
                </main>
            </div>
        </ProtectedRoute>
    )
}
