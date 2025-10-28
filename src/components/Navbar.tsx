"use client"

import { Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

export default function Navbar() {
    const pathname = usePathname()
    const [mobileOpen, setMobileOpen] = useState(false)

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

    const navLinks = [
        { href: "/", label: "Início" },
        { href: "/saiba-mais", label: "Saiba Mais" },
        { href: "/login", label: "Login" },
        { href: "/cadastro", label: "Cadastro" },
        { href: "/suporte", label: "Suporte" },
    ]

    return (
        <header className="bg-white/90 sticky top-0 z-50 border-b border-slate-200">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">F</span>
                            </div>
                            <span className="ml-3 text-xl font-bold text-slate-800 hidden sm:block">FATEC - Sistema de Estágio</span>
                        </Link>
                    </div>
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link
                            href="/login"
                            className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-sm hover:shadow-md"
                        >
                            Acessar Sistema
                        </Link>
                    </nav>
                    <div className="md:hidden">
                        <button onClick={() => setMobileOpen(true)} aria-label="Abrir menu">
                            <Menu className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
            {/* Menu Mobile Drawer */}
            {mobileOpen && (
                <div className="fixed inset-0 z-50">
                    <div
                        className="absolute inset-0 bg-black/40"
                        onClick={() => setMobileOpen(false)}
                    ></div>
                    <nav className="fixed top-0 right-0 w-64 h-full max-h-screen bg-white shadow-lg p-6 flex flex-col gap-6 animate-slide-in" style={{height: '100vh'}}>
                        <button
                            className="self-end mb-4 p-2 rounded-full text-slate-500 hover:bg-slate-100"
                            onClick={() => setMobileOpen(false)}
                            aria-label="Fechar menu"
                        >
                            <X className="w-6 h-6" />
                        </button>
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`${isActive ? "text-blue-600 font-semibold" : "text-slate-600"} hover:text-blue-600 transition-colors text-lg`}
                                    onClick={() => setMobileOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            )
                        })}
                        <Link
                            href="/login"
                            className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-sm hover:shadow-md text-center"
                            onClick={() => setMobileOpen(false)}
                        >
                            Acessar Sistema
                        </Link>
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
