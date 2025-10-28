"use client"

import Link from "next/link"
import { AlertTriangle, Home, ArrowLeft } from "lucide-react"

export default function NotFound() {
    return (
        <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 px-6 py-12">
            <div className="max-w-lg w-full bg-white rounded-3xl shadow-2xl p-10 flex flex-col items-center border border-slate-100">
                {/* Logo FATEC */}
                <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center mr-3">
                        <span className="text-white font-bold text-lg">F</span>
                    </div>
                    <span className="text-xl font-bold text-slate-800">FATEC - Sistema de Estágio</span>
                </div>

                {/* Ícone de erro */}
                <div className="flex justify-center mb-6">
                    <span className="inline-flex items-center justify-center rounded-full bg-red-100 p-6 shadow-md">
                        <AlertTriangle className="w-20 h-20 text-red-500" />
                    </span>
                </div>

                {/* Conteúdo principal */}
                <h1 className="text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">404</h1>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Página não encontrada</h2>
                <p className="text-slate-600 mb-8 text-lg text-center">
                    A página que você procura não existe no sistema de estágio ou foi movida para outro local.
                </p>

                {/* Botões de ação */}
                <div className="flex flex-col sm:flex-row gap-4 w-full">
                    <Link
                        href="/"
                        className="flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-lg font-semibold text-lg shadow-lg transition-all"
                    >
                        <Home className="w-5 h-5 mr-2" />
                        Página Inicial
                    </Link>
                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center justify-center border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-semibold text-lg transition-all"
                    >
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        Voltar
                    </button>
                </div>

                {/* Informações adicionais */}
                <div className="mt-8 p-4 bg-slate-50 rounded-lg w-full">
                    <p className="text-sm text-slate-600 text-center">
                        Se você acredita que isso é um erro, entre em contato com o suporte técnico.
                    </p>
                    <Link 
                        href="/suporte" 
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium block text-center mt-2"
                    >
                        Contatar Suporte
                    </Link>
                </div>
            </div>
        </main>
    )
}
