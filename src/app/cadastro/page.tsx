"use client"

import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import { useUsers, type RegisterData } from "@/hooks/useUsers"
import { ArrowLeft, BookOpen, CheckCircle, Eye, EyeOff, GraduationCap, Lock, Mail, User } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function CadastroPage() {
    const router = useRouter()
    const { register, error, loading } = useUsers()
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        confirmPassword: "",
        name: "",
        ra: "",
        course: "",
        semester: "",
        stageType: ""
    })
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [validationErrors, setValidationErrors] = useState<Record<string, string>>({})

    const courses = [
        "Análise e Desenvolvimento de Sistemas",
        "Desenvolvimento de Software Multiplataforma",
        "Gestão da Produção Industrial",
        "Gestão de Recursos Humanos",
        "Gestão de Negócios (EAD)",
    ]

    const semesters = [
        "1º Semestre",
        "2º Semestre",
        "3º Semestre",
        "4º Semestre",
        "5º Semestre",
        "6º Semestre"
    ]

    const stageTypes = [
        { value: "supervisionado", label: "Estágio Supervisionado" },
        { value: "equivalencia", label: "Equivalência" }
    ]

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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

        if (!formData.name.trim()) {
            errors.name = "Nome é obrigatório"
        }

        if (!formData.email.trim()) {
            errors.email = "E-mail é obrigatório"
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            errors.email = "E-mail inválido"
        }

        if (!formData.ra.trim()) {
            errors.ra = "R.A é obrigatório"
        }

        if (!formData.course) {
            errors.course = "Curso é obrigatório"
        }

        if (!formData.semester) {
            errors.semester = "Semestre é obrigatório"
        }

        if (!formData.stageType) {
            errors.stageType = "Tipo de estágio é obrigatório"
        }

        if (!formData.password) {
            errors.password = "Senha é obrigatória"
        } else if (formData.password.length < 6) {
            errors.password = "Senha deve ter pelo menos 6 caracteres"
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
        setSuccess(false)

        try {
            const registerData: RegisterData = {
                name: formData.name.trim(),
                email: formData.email.trim(),
                password: formData.password,
                ra: formData.ra.trim(),
                course: formData.course,
                role: "aluno" // Por padrão, cadastros são de alunos
            }

            await register(registerData)
            setSuccess(true)
            
            // Redirecionar para login após 2 segundos
            setTimeout(() => {
                router.push("/login")
            }, 2000)

        } catch (error) {
            console.error("Erro no cadastro:", error)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="bg-gray-50 min-h-screen text-slate-700 font-sans">
            <Navbar />

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="max-w-2xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="flex items-center justify-center mb-4">
                            <img src="/assets/icons/logo.png" alt="FATEC" width={128} height={128} />
                        </div>
                        <h1 className="text-3xl font-bold text-slate-900 mb-2">Cadastro no Sistema</h1>
                        <p className="text-slate-600">Preencha os dados para acessar o sistema de estágio</p>
                    </div>

                    {/* Formulário de Cadastro */}
                    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
                        {/* Mensagem de Sucesso */}
                        {success && (
                            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                                <div className="flex items-center">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                                    <p className="text-green-700 font-medium">Cadastro realizado com sucesso!</p>
                                </div>
                                <p className="text-green-600 text-sm mt-1">
                                    Você será redirecionado para a página de login em alguns segundos...
                                </p>
                            </div>
                        )}

                        {/* Mensagem de Erro */}
                        {error && (
                            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                                <p className="text-red-600 text-sm">{error}</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Nome Completo */}
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                                    Nome Completo
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="Digite seu nome completo"
                                        className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                                            validationErrors.name ? "border-red-300" : "border-slate-300"
                                        }`}
                                    />
                                </div>
                                {validationErrors.name && (
                                    <p className="mt-1 text-sm text-red-600">{validationErrors.name}</p>
                                )}
                            </div>

                            {/* R.A */}
                            <div>
                                <label htmlFor="ra" className="block text-sm font-medium text-slate-700 mb-2">
                                    R.A (Registro Acadêmico)
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <GraduationCap className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        id="ra"
                                        name="ra"
                                        type="text"
                                        required
                                        value={formData.ra}
                                        onChange={handleInputChange}
                                        placeholder="Digite seu R.A"
                                        className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                                            validationErrors.ra ? "border-red-300" : "border-slate-300"
                                        }`}
                                    />
                                </div>
                                {validationErrors.ra && (
                                    <p className="mt-1 text-sm text-red-600">{validationErrors.ra}</p>
                                )}
                            </div>

                            {/* E-mail Organizacional */}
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
                                        className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                                            validationErrors.email ? "border-red-300" : "border-slate-300"
                                        }`}
                                    />
                                </div>
                                {validationErrors.email ? (
                                    <p className="mt-1 text-sm text-red-600">{validationErrors.email}</p>
                                ) : (
                                    <p className="mt-1 text-xs text-slate-500">
                                        Use seu e-mail institucional da FATEC
                                    </p>
                                )}
                            </div>

                            {/* Curso e Semestre */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="course" className="block text-sm font-medium text-slate-700 mb-2">
                                        Curso
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <BookOpen className="h-5 w-5 text-slate-400" />
                                        </div>
                                        <select
                                            id="course"
                                            name="course"
                                            required
                                            value={formData.course}
                                            onChange={handleInputChange}
                                            className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors appearance-none bg-white ${
                                                validationErrors.course ? "border-red-300" : "border-slate-300"
                                            }`}
                                        >
                                            <option value="">Selecione seu curso</option>
                                            {courses.map((course) => (
                                                <option key={course} value={course}>
                                                    {course}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    {validationErrors.course && (
                                        <p className="mt-1 text-sm text-red-600">{validationErrors.course}</p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="semester" className="block text-sm font-medium text-slate-700 mb-2">
                                        Semestre
                                    </label>
                                    <select
                                        id="semester"
                                        name="semester"
                                        required
                                        value={formData.semester}
                                        onChange={handleInputChange}
                                        className={`block w-full px-3 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors appearance-none bg-white ${
                                            validationErrors.semester ? "border-red-300" : "border-slate-300"
                                        }`}
                                    >
                                        <option value="">Selecione o semestre</option>
                                        {semesters.map((semester) => (
                                            <option key={semester} value={semester}>
                                                {semester}
                                            </option>
                                        ))}
                                    </select>
                                    {validationErrors.semester && (
                                        <p className="mt-1 text-sm text-red-600">{validationErrors.semester}</p>
                                    )}
                                </div>
                            </div>

                            {/* Tipo de Estágio */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-3">
                                    Tipo de Estágio
                                </label>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {stageTypes.map((type) => (
                                        <label
                                            key={type.value}
                                            className={`relative flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                                                formData.stageType === type.value
                                                    ? "border-blue-500 bg-blue-50"
                                                    : validationErrors.stageType
                                                    ? "border-red-300"
                                                    : "border-slate-200 hover:border-blue-300"
                                            }`}
                                        >
                                            <input
                                                type="radio"
                                                name="stageType"
                                                value={type.value}
                                                checked={formData.stageType === type.value}
                                                onChange={handleInputChange}
                                                className="sr-only"
                                            />
                                            <div className="flex items-center">
                                                <div className={`w-4 h-4 rounded-full border-2 mr-3 ${formData.stageType === type.value
                                                        ? "border-blue-500 bg-blue-500"
                                                        : "border-slate-300"
                                                    }`}>
                                                    {formData.stageType === type.value && (
                                                        <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                                                    )}
                                                </div>
                                                <span className="text-sm font-medium text-slate-700">
                                                    {type.label}
                                                </span>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                                {validationErrors.stageType && (
                                    <p className="mt-2 text-sm text-red-600">{validationErrors.stageType}</p>
                                )}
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
                                        className={`block w-full pl-10 pr-10 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                                            validationErrors.password ? "border-red-300" : "border-slate-300"
                                        }`}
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
                                {validationErrors.password ? (
                                    <p className="mt-1 text-sm text-red-600">{validationErrors.password}</p>
                                ) : (
                                    <p className="mt-1 text-xs text-slate-500">
                                        Mínimo de 6 caracteres
                                    </p>
                                )}
                            </div>

                            {/* Confirmar Senha */}
                            <div>
                                <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 mb-2">
                                    Confirmar Senha
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        type={showConfirmPassword ? "text" : "password"}
                                        required
                                        value={formData.confirmPassword}
                                        onChange={handleInputChange}
                                        placeholder="Confirme sua senha"
                                        className={`block w-full pl-10 pr-10 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                                            validationErrors.confirmPassword ? "border-red-300" : "border-slate-300"
                                        }`}
                                    />
                                    <button
                                        type="button"
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    >
                                        {showConfirmPassword ? (
                                            <EyeOff className="h-5 w-5 text-slate-400 hover:text-slate-600" />
                                        ) : (
                                            <Eye className="h-5 w-5 text-slate-400 hover:text-slate-600" />
                                        )}
                                    </button>
                                </div>
                                {validationErrors.confirmPassword && (
                                    <p className="mt-1 text-sm text-red-600">{validationErrors.confirmPassword}</p>
                                )}
                            </div>

                            {/* Botão de Cadastro */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-blue-400 disabled:to-indigo-400 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl disabled:shadow-md"
                            >
                                {isLoading ? (
                                    <div className="flex items-center justify-center">
                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                        Criando conta...
                                    </div>
                                ) : (
                                    "Criar Conta"
                                )}
                            </button>
                        </form>

                        {/* Link para Login */}
                        <div className="mt-6 text-center">
                            <p className="text-slate-600">
                                Já tem uma conta?{" "}
                                <Link
                                    href="/login"
                                    className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
                                >
                                    Faça login aqui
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
