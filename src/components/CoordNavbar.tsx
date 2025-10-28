"use client"

import { useAuth } from "@/hooks/useAuth"
import { BookOpen, FileText, Home, LogOut, Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

export default function CoordNavbar() {
    const pathname = usePathname()
    const [mobileOpen, setMobileOpen] = useState(false)
    const { user, logout } = useAuth()

    useEffect(() => {
        if (mobileOpen) {
            document.body.classList.add("overflow-hidden")
        } else {
            document.body.classList.remove("overflow-hidden")
        }
        return () => {
            document.body.classList.remove("overflow-hidden")
        }
    }, [mobileOpen])

    const coordLinks = [
        { href: "/coordenador", label: "Dashboard", icon: Home },
        { href: "/coordenador/documentos", label: "Documentos", icon: FileText },
        { href: "/coordenador/modelos", label: "Modelos", icon: BookOpen },
    ]

    return (
        <header className="bg-white/90 text-slate-700 sticky top-0 z-50 border-b border-slate-200 shadow-sm">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo e Título */}
                    <div className="flex items-center">
                        <Link href="/coordenador" className="flex items-center">
                            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mr-3">
                                <span className="text-white font-bold text-lg">C</span>
                            </div>
                            <div className="hidden sm:block">
                                <span className="text-xl font-bold text-slate-900">Painel do Coordenador</span>
                                <p className="text-xs text-slate-500">FATEC - Sistema de Estágio</p>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-1">
                        {coordLinks.map((link) => {
                            const isActive = pathname === link.href
                            const Icon = link.icon
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                        isActive 
                                            ? "bg-green-600 text-white" 
                                            : "text-slate-600 hover:text-green-600 hover:bg-green-50"
                                    }`}
                                >
                                    <Icon className="w-4 h-4 mr-2" />
                                    {link.label}
                                </Link>
                            )
                        })}
                    </nav>

                    {/* User Actions */}
                    <div className="flex items-center space-x-4">
                        <Link
                            href="/"
                        className="hidden sm:flex items-center text-slate-600 hover:text-green-600 transition-colors"
                        >
                            <Home className="w-4 h-4 mr-1" />
                            <span className="text-sm">Voltar ao Site</span>
                        </Link>
                        
                        <button 
                            onClick={logout}
                            className="flex items-center text-slate-600 hover:text-green-600 transition-colors"
                        >
                            <LogOut className="w-4 h-4 mr-1" />
                            <span className="text-sm hidden sm:block">Sair</span>
                        </button>

                        {/* Mobile Menu Button */}
                        <button 
                            onClick={() => setMobileOpen(true)} 
                            className="lg:hidden p-2 text-slate-600 hover:text-green-600"
                            aria-label="Abrir menu"
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Drawer */}
            {mobileOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <div
                        className="absolute inset-0 bg-black/40"
                        onClick={() => setMobileOpen(false)}
                    ></div>
                    <nav className="fixed top-0 right-0 w-80 h-full max-h-screen bg-white shadow-lg p-6 flex flex-col gap-2 animate-slide-in">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center">
                                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mr-3">
                                    <span className="text-white font-bold text-lg">C</span>
                                </div>
                                <div>
                                    <span className="text-lg font-bold text-slate-900">Painel do Coordenador</span>
                                    <p className="text-xs text-slate-500">FATEC - Sistema de Estágio</p>
                                </div>
                            </div>
                            <button
                                className="p-2 rounded-full text-slate-600 hover:bg-slate-100 hover:text-green-600"
                                onClick={() => setMobileOpen(false)}
                                aria-label="Fechar menu"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Navigation Links */}
                        <div className="flex-1 space-y-1">
                            {coordLinks.map((link) => {
                                const isActive = pathname === link.href
                                const Icon = link.icon
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={`flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                                            isActive 
                                                ? "bg-green-600 text-white" 
                                                : "text-slate-600 hover:text-green-600 hover:bg-green-50"
                                        }`}
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        <Icon className="w-5 h-5 mr-3" />
                                        {link.label}
                                    </Link>
                                )
                            })}
                        </div>

                        {/* Footer Actions */}
                        <div className="border-t border-slate-200 pt-4 space-y-2">
                            <Link
                                href="/"
                                className="flex items-center px-3 py-2 text-slate-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                onClick={() => setMobileOpen(false)}
                            >
                                <Home className="w-5 h-5 mr-3" />
                                Voltar ao Site
                            </Link>
                            <button 
                                className="flex items-center px-3 py-2 text-slate-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors w-full"
                                onClick={() => {
                                    setMobileOpen(false)
                                    logout()
                                }}
                            >
                                <LogOut className="w-5 h-5 mr-3" />
                                Sair do Sistema
                            </button>
                        </div>
                    </nav>
                </div>
            )}

            <style jsx global>{`
                @keyframes slide-in {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }
                .animate-slide-in {
                    animation: slide-in 0.2s ease;
                }
            `}</style>
        </header>
    )
}
