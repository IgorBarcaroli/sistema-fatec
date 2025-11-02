"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Eye, EyeOff, Mail, Lock, ArrowLeft } from "lucide-react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { useAuth } from "@/hooks/useAuth"

export default function LoginPage() {
    const router = useRouter()
    const { login, isAuthenticated, isLoading: authLoading } = useAuth()
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError("")

        try {
            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.error || "Erro ao fazer login")
            }

            // Usar o hook de autenticação para salvar os dados
            login(data.user, data.token)
            console.log(data.user.role)
            // Redirecionar baseado no tipo de usuário
            switch (data.user.role) {
                case "admin":
                    router.push("/admin")
                    break
                case "coordenador":
                    router.push("/coordenador")
                    break
                case "supervisor":
                    router.push("/coordenador")
                    break
                case "aluno":
                    router.push("/aluno")
                    break
                default:
                    router.push("/admin")
                    break
            }
        } catch (error) {
            console.error("Erro no login:", error)
            setError(error instanceof Error ? error.message : "Erro ao fazer login")
        } finally {
            setIsLoading(false)
        }
    }

    // Mostrar loading enquanto verifica autenticação
    if (authLoading) {
        return (
            <div className="bg-gray-50 min-h-screen text-slate-700 font-sans flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-slate-600">Verificando autenticação...</p>
                </div>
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
                        <h1 className="text-3xl font-bold text-slate-900 mb-2">Acessar Sistema</h1>
                        <p className="text-slate-600">Entre com suas credenciais da FATEC</p>
                    </div>

                    {/* Formulário de Login */}
                    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
                        {/* Exibir erro se houver */}
                        {error && (
                            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                                <p className="text-sm text-red-600">{error}</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* E-mail */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                                    E-mail Organizacional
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
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="seu.email@fatec.sp.gov.br"
                                        className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                    />
                                </div>
                                <p className="mt-1 text-xs text-slate-500">
                                    Use seu e-mail institucional da FATEC
                                </p>
                            </div>

                            {/* Senha */}
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                                    Senha
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        id="password"
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        required
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        placeholder="Digite sua senha"
                                        className="block w-full pl-10 pr-10 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                                    />
                                    <button
                                        type="button"
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? (
                                            <EyeOff className="h-5 w-5 text-slate-400 hover:text-slate-600" />
                                        ) : (
                                            <Eye className="h-5 w-5 text-slate-400 hover:text-slate-600" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Esqueci a senha */}
                            <div className="flex justify-end">
                                <Link
                                    href="/esqueci-senha"
                                    className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
                                >
                                    Esqueci minha senha
                                </Link>
                            </div>

                            {/* Botão de Login */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-blue-400 disabled:to-indigo-400 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl disabled:shadow-md"
                            >
                                {isLoading ? (
                                    <div className="flex items-center justify-center">
                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                        Entrando...
                                    </div>
                                ) : (
                                    "Entrar no Sistema"
                                )}
                            </button>
                        </form>

                        {/* Link para Cadastro */}
                        <div className="mt-6 text-center">
                            <p className="text-slate-600">
                                Não tem uma conta?{" "}
                                <Link
                                    href="/cadastro"
                                    className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
                                >
                                    Cadastre-se aqui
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

            <Footer />
        </div>
    )
}
