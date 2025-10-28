"use client"

import { useState } from "react"
import Link from "next/link"
import { Mail, ArrowLeft, CheckCircle, AlertCircle } from "lucide-react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

export default function EsqueciSenhaPage() {
    const [email, setEmail] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [emailSent, setEmailSent] = useState(false)
    const [error, setError] = useState("")

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError("")
        
        try {
            const response = await fetch('/api/auth/forgot-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email })
            })

            const data = await response.json()

            if (response.ok) {
                setEmailSent(true)
            } else {
                setError(data.error || "Erro ao enviar email")
            }
        } catch (error) {
            setError("Erro de conexão. Tente novamente.")
        } finally {
            setIsLoading(false)
        }
    }

    if (emailSent) {
        return (
            <div className="bg-gray-50 min-h-screen text-slate-700 font-sans">
                <Navbar />
                
                <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="max-w-md mx-auto">
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-slate-900 mb-2">E-mail Enviado!</h1>
                            <p className="text-slate-600">
                                Enviamos um link para redefinir sua senha para <strong>{email}</strong>
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 text-center">
                            <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-2xl mx-auto mb-6">
                                <CheckCircle className="w-8 h-8 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Email Enviado!</h2>
                            <p className="text-slate-600 mb-6">
                                Enviamos um link para redefinir sua senha para <strong>{email}</strong>
                            </p>
                            
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left">
                                <h3 className="font-semibold text-blue-900 mb-2">📧 Próximos passos:</h3>
                                <ul className="text-blue-800 text-sm space-y-1">
                                    <li>• Verifique sua caixa de entrada</li>
                                    <li>• Procure na pasta de spam/lixo eletrônico</li>
                                    <li>• Clique no link recebido</li>
                                    <li>• Crie uma nova senha segura</li>
                                </ul>
                            </div>
                            
                            <div className="space-y-4">
                                <Link
                                    href="/login"
                                    className="block w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
                                >
                                    Voltar para o Login
                                </Link>
                                
                                <button
                                    onClick={() => {
                                        setEmailSent(false)
                                        setEmail("")
                                        setError("")
                                    }}
                                    className="block w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50 py-3 px-4 rounded-lg font-semibold transition-all"
                                >
                                    Tentar outro e-mail
                                </button>
                            </div>
                        </div>
                    </div>
                </main>

                <Footer />
            </div>
        )
    }

    return (
        <div className="bg-gray-50 min-h-screen text-slate-700 font-sans">
            <Navbar />
            
            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="max-w-md mx-auto">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="flex items-center justify-center mb-4">
                            <img src="/assets/icons/logo.png" alt="FATEC" width={128} height={128} />
                        </div>
                        <h1 className="text-3xl font-bold text-slate-900 mb-2">Esqueci minha senha</h1>
                        <p className="text-slate-600">Digite seu e-mail para receber instruções de redefinição</p>
                    </div>

                    {/* Formulário */}
                    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
                        {error && (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                                <div className="flex items-center">
                                    <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
                                    <p className="text-red-800 text-sm">{error}</p>
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* E-mail */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                                    E-mail Cadastrado
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="seu.email@fatec.sp.gov.br"
                                        className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                        disabled={isLoading}
                                    />
                                </div>
                                <p className="mt-1 text-xs text-slate-500">
                                    Use o mesmo e-mail cadastrado no sistema
                                </p>
                            </div>

                            {/* Botão de Envio */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-blue-400 disabled:to-indigo-400 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl disabled:shadow-md"
                            >
                                {isLoading ? (
                                    <div className="flex items-center justify-center">
                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                        Enviando...
                                    </div>
                                ) : (
                                    "Enviar Instruções"
                                )}
                            </button>

                            {/* Informações de Segurança */}
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                <h3 className="font-semibold text-blue-900 mb-2">🔒 Segurança</h3>
                                <ul className="text-blue-800 text-sm space-y-1">
                                    <li>• O link de redefinição é válido por 1 hora</li>
                                    <li>• Verifique sua caixa de spam se não receber o email</li>
                                    <li>• Se não solicitou, ignore o email</li>
                                </ul>
                            </div>
                        </form>

                        {/* Link para Login */}
                        <div className="mt-6 text-center">
                            <p className="text-slate-600">
                                Lembrou da senha?{" "}
                                <Link
                                    href="/login"
                                    className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
                                >
                                    Voltar para o login
                                </Link>
                            </p>
                        </div>
                    </div>

                    {/* Voltar para Home */}
                    <div className="mt-6 text-center">
                        <Link
                            href="/"
                            className="inline-flex items-center text-slate-600 hover:text-slate-800 transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Voltar para a página inicial
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    )
}
