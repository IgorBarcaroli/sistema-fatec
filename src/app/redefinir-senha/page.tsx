"use client"

import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import { ArrowLeft, CheckCircle, Eye, EyeOff, Lock, Mail, Shield, User } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState, Suspense } from "react"

function RedefinirSenhaForm() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const token = searchParams.get('token')

    const [formData, setFormData] = useState({
        password: "",
        confirmPassword: ""
    })
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [isValidatingToken, setIsValidatingToken] = useState(true)
    const [tokenValid, setTokenValid] = useState(false)
    const [userInfo, setUserInfo] = useState<any>(null)
    const [error, setError] = useState("")
    const [success, setSuccess] = useState(false)
    const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})

    // Verificar token ao carregar a página
    useEffect(() => {
        if (!token) {
            setError("Token não fornecido")
            setIsValidatingToken(false)
            return
        }

        validateToken()
    }, [token])

    const validateToken = async () => {
        try {
            const response = await fetch('/api/auth/verify-reset-token', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ token })
            })

            const data = await response.json()

            if (response.ok && data.valid) {
                setTokenValid(true)
                setUserInfo(data.user)
            } else {
                setError(data.error || "Token inválido")
            }
        } catch (error) {
            setError("Erro ao verificar token")
        } finally {
            setIsValidatingToken(false)
        }
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
        
        // Limpar erro de validação quando o usuário começar a digitar
        if (validationErrors[name]) {
            setValidationErrors(prev => ({
                ...prev,
                [name]: ""
            }))
        }
    }

    const validateForm = () => {
        const errors: Record<string, string> = {}

        if (!formData.password) {
            errors.password = "Nova senha é obrigatória"
        } else if (formData.password.length < 6) {
            errors.password = "A senha deve ter pelo menos 6 caracteres"
        }

        if (!formData.confirmPassword) {
            errors.confirmPassword = "Confirmação de senha é obrigatória"
        } else if (formData.password !== formData.confirmPassword) {
            errors.confirmPassword = "As senhas não coincidem"
        }

        setValidationErrors(errors)
        return Object.keys(errors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        
        if (!validateForm()) {
            return
        }

        setIsLoading(true)
        setError("")

        try {
            const response = await fetch('/api/auth/reset-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    token,
                    password: formData.password
                })
            })

            const data = await response.json()

            if (response.ok) {
                setSuccess(true)
                // Redirecionar para login após 3 segundos
                setTimeout(() => {
                    router.push('/login')
                }, 3000)
            } else {
                setError(data.error || "Erro ao redefinir senha")
            }
        } catch (error) {
            setError("Erro de conexão. Tente novamente.")
        } finally {
            setIsLoading(false)
        }
    }

    // Loading state para validação do token
    if (isValidatingToken) {
        return (
            <div className="bg-gray-50 min-h-screen text-slate-700 font-sans">
                <Navbar />
                <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="flex items-center justify-center min-h-[400px]">
                        <div className="flex flex-col items-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                            <p className="text-slate-600">Verificando token...</p>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        )
    }

    // Token inválido
    if (!tokenValid) {
        return (
            <div className="bg-gray-50 min-h-screen text-slate-700 font-sans">
                <Navbar />
                <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="max-w-md mx-auto">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
                            <div className="text-center">
                                <div className="flex items-center justify-center w-16 h-16 bg-red-100 rounded-2xl mx-auto mb-6">
                                    <Shield className="w-8 h-8 text-red-600" />
                                </div>
                                <h1 className="text-2xl font-bold text-slate-900 mb-4">Token Inválido</h1>
                                <p className="text-slate-600 mb-6">{error}</p>
                                <div className="space-y-3">
                                    <Link 
                                        href="/esqueci-senha"
                                        className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all flex items-center justify-center"
                                    >
                                        <Mail className="w-5 h-5 mr-2" />
                                        Solicitar Novo Link
                                    </Link>
                                    <Link 
                                        href="/login"
                                        className="w-full border border-slate-300 text-slate-700 px-6 py-3 rounded-lg font-semibold hover:bg-slate-50 transition-all flex items-center justify-center"
                                    >
                                        <ArrowLeft className="w-5 h-5 mr-2" />
                                        Voltar ao Login
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        )
    }

    // Sucesso
    if (success) {
        return (
            <div className="bg-gray-50 min-h-screen text-slate-700 font-sans">
                <Navbar />
                <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="max-w-md mx-auto">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
                            <div className="text-center">
                                <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-2xl mx-auto mb-6">
                                    <CheckCircle className="w-8 h-8 text-green-600" />
                                </div>
                                <h1 className="text-2xl font-bold text-slate-900 mb-4">Senha Redefinida!</h1>
                                <p className="text-slate-600 mb-6">
                                    Sua senha foi redefinida com sucesso. Você será redirecionado para o login em alguns segundos.
                                </p>
                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                                    <p className="text-blue-800 text-sm">
                                        <strong>Próximos passos:</strong><br />
                                        1. Faça login com sua nova senha<br />
                                        2. Considere ativar a autenticação em duas etapas<br />
                                        3. Mantenha sua senha segura
                                    </p>
                                </div>
                                <Link 
                                    href="/login"
                                    className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all flex items-center justify-center"
                                >
                                    <User className="w-5 h-5 mr-2" />
                                    Ir para Login
                                </Link>
                            </div>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        )
    }

    // Formulário de redefinição
    return (
        <div className="bg-gray-50 min-h-screen text-slate-700 font-sans">
            <Navbar />

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="max-w-md mx-auto">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
                        <div className="text-center mb-8">
                            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mx-auto mb-6">
                                <Lock className="w-8 h-8 text-blue-600" />
                            </div>
                            <h1 className="text-3xl font-bold text-slate-900 mb-2">Redefinir Senha</h1>
                            <p className="text-slate-600">
                                Olá, <strong>{userInfo?.name}</strong>!<br />
                                Digite sua nova senha abaixo.
                            </p>
                        </div>

                        {error && (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                                <div className="flex items-center">
                                    <Shield className="w-5 h-5 text-red-600 mr-2" />
                                    <p className="text-red-800 text-sm">{error}</p>
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                                    Nova Senha
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                            validationErrors.password ? "border-red-300" : "border-slate-300"
                                        }`}
                                        placeholder="Digite sua nova senha"
                                        disabled={isLoading}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                        disabled={isLoading}
                                    >
                                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                                {validationErrors.password && (
                                    <p className="text-red-600 text-sm mt-1">{validationErrors.password}</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 mb-2">
                                    Confirmar Nova Senha
                                </label>
                                <div className="relative">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleInputChange}
                                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                                            validationErrors.confirmPassword ? "border-red-300" : "border-slate-300"
                                        }`}
                                        placeholder="Confirme sua nova senha"
                                        disabled={isLoading}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                        disabled={isLoading}
                                    >
                                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                    </button>
                                </div>
                                {validationErrors.confirmPassword && (
                                    <p className="text-red-600 text-sm mt-1">{validationErrors.confirmPassword}</p>
                                )}
                            </div>

                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                <h3 className="font-semibold text-blue-900 mb-2">Requisitos da senha:</h3>
                                <ul className="text-blue-800 text-sm space-y-1">
                                    <li>• Mínimo de 6 caracteres</li>
                                    <li>• Use uma combinação de letras e números</li>
                                    <li>• Evite senhas óbvias ou pessoais</li>
                                </ul>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                            >
                                {isLoading ? (
                                    <>
                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                        Redefinindo...
                                    </>
                                ) : (
                                    <>
                                        <Lock className="w-5 h-5 mr-2" />
                                        Redefinir Senha
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="mt-6 text-center">
                            <Link 
                                href="/login"
                                className="text-slate-600 hover:text-slate-800 text-sm flex items-center justify-center"
                            >
                                <ArrowLeft className="w-4 h-4 mr-1" />
                                Voltar ao Login
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}

function LoadingFallback() {
    return (
        <div className="bg-gray-50 min-h-screen text-slate-700 font-sans">
            <Navbar />
            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex items-center justify-center min-h-[400px]">
                    <div className="flex flex-col items-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                        <p className="text-slate-600">Carregando...</p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default function RedefinirSenhaPage() {
    return (
        <Suspense fallback={<LoadingFallback />}>
            <RedefinirSenhaForm />
        </Suspense>
    )
}
