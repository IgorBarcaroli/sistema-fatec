"use client"

import { AlertCircle, BarChart3, BookOpen, CheckCircle, Clock, FileText, TrendingUp, Users } from "lucide-react"
import { useEffect, useState } from "react"

interface AdminStatsResponse {
    totals: {
        totalModels: number
        totalSubmissions: number
        usersActive: number
        approvalRate: number
    }
    statusCounts: {
        enviado: number
        emAnalise: number
        aprovado: number
        reprovado: number
    }
    recent: Array<{ id: string; name: string; student: string; course: string; ra: string; status: string; date: string }>
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<AdminStatsResponse | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const load = async () => {
            try {
                setLoading(true)
                setError(null)
                const res = await fetch("/api/admin/stats")
                if (!res.ok) {
                    const data = await res.json().catch(() => ({}))
                    throw new Error(data.error || "Erro ao carregar estatísticas")
                }
                const data = await res.json()
                setStats(data)
            } catch (e) {
                setError(e instanceof Error ? e.message : "Erro ao carregar estatísticas")
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [])

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "aprovado":
                return <CheckCircle className="w-4 h-4 text-green-500" />
            case "enviado":
                return <Clock className="w-4 h-4 text-yellow-500" />
            case "em-analise":
                return <AlertCircle className="w-4 h-4 text-gray-400" />
            default:
                return <AlertCircle className="w-4 h-4 text-gray-400" />
        }
    }

    const getStatusText = (status: string) => {
        switch (status) {
            case "aprovado":
                return "Aprovado"
            case "enviado":
                return "Enviado"
            case "em-analise":
                return "Em análise"
            case "reprovado":
                return "Reprovado"
            default:
                return "Desconhecido"
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case "aprovado":
                return "bg-green-100 text-green-800"
            case "enviado":
                return "bg-yellow-100 text-yellow-800"
            case "em-analise":
                return "bg-blue-100 text-blue-800"
            case "reprovado":
                return "bg-red-100 text-red-800"
            default:
                return "bg-gray-100 text-gray-800"
        }
    }

    return (
        <div className="space-y-8">
            {loading && (<div className="text-sm text-slate-500">Carregando estatísticas...</div>)}
            {error && (<div className="bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2 rounded">{error}</div>)}
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Dashboard Administrativo</h1>
                <p className="text-slate-600 mt-2">Visão geral do sistema de controle de estágio</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-600">Modelos de Documentos</p>
                            <p className="text-2xl font-bold text-slate-900 mt-1">{stats?.totals.totalModels ?? '-'}</p>
                        </div>
                        <div className="p-3 rounded-lg bg-blue-100">
                            <FileText className="w-6 h-6 text-blue-600" />
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-600">Envios de Alunos</p>
                            <p className="text-2xl font-bold text-slate-900 mt-1">{stats?.totals.totalSubmissions ?? '-'}</p>
                        </div>
                        <div className="p-3 rounded-lg bg-yellow-100">
                            <Clock className="w-6 h-6 text-yellow-600" />
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-600">Usuários Ativos</p>
                            <p className="text-2xl font-bold text-slate-900 mt-1">{stats?.totals.usersActive ?? '-'}</p>
                        </div>
                        <div className="p-3 rounded-lg bg-green-100">
                            <Users className="w-6 h-6 text-green-600" />
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-600">Taxa de Aprovação</p>
                            <p className="text-2xl font-bold text-slate-900 mt-1">{stats ? `${stats.totals.approvalRate}%` : '-'}</p>
                        </div>
                        <div className="p-3 rounded-lg bg-purple-100">
                            <TrendingUp className="w-6 h-6 text-purple-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts and Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Document Status Chart */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-slate-900">Status dos Documentos</h3>
                        <BarChart3 className="w-5 h-5 text-slate-400" />
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <div className="w-3 h-3 bg-yellow-500 rounded-full mr-3"></div>
                                <span className="text-sm text-slate-600">Enviados</span>
                            </div>
                            <span className="text-sm font-semibold text-slate-900">{stats?.statusCounts.enviado ?? 0}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                                <span className="text-sm text-slate-600">Em análise</span>
                            </div>
                            <span className="text-sm font-semibold text-slate-900">{stats?.statusCounts.emAnalise ?? 0}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <div className="w-3 h-3 bg-gray-400 rounded-full mr-3"></div>
                                <span className="text-sm text-slate-600">Reprovados</span>
                            </div>
                            <span className="text-sm font-semibold text-slate-900">{stats?.statusCounts.reprovado ?? 0}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                                <span className="text-sm text-slate-600">Aprovados</span>
                            </div>
                            <span className="text-sm font-semibold text-slate-900">{stats?.statusCounts.aprovado ?? 0}</span>
                        </div>
                    </div>
                </div>

                {/* Recent Documents */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-slate-900">Documentos Recentes</h3>
                        <FileText className="w-5 h-5 text-slate-400" />
                    </div>
                    <div className="space-y-4">
                        {stats?.recent.map((doc) => (
                            <div key={doc.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                <div className="flex items-center">
                                    {getStatusIcon(doc.status)}
                                    <div className="ml-3">
                                        <p className="text-sm font-medium text-slate-900">{doc.name}</p>
                                        <p className="text-xs text-slate-500">{doc.student} - {doc.course}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(doc.status)}`}>
                                        {getStatusText(doc.status)}
                                    </span>
                                    <p className="text-xs text-slate-500 mt-1">{new Date(doc.date).toLocaleDateString('pt-BR')}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-6">Ações Rápidas</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <button className="flex items-center p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                        <FileText className="w-5 h-5 text-blue-600 mr-3" />
                        <span className="text-sm font-medium text-slate-700">Gerenciar Documentos</span>
                    </button>
                    <button className="flex items-center p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                        <Users className="w-5 h-5 text-green-600 mr-3" />
                        <span className="text-sm font-medium text-slate-700">Adicionar Usuário</span>
                    </button>
                    <button className="flex items-center p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                        <BookOpen className="w-5 h-5 text-purple-600 mr-3" />
                        <span className="text-sm font-medium text-slate-700">Criar Modelo</span>
                    </button>
                    <button className="flex items-center p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                        <BarChart3 className="w-5 h-5 text-orange-600 mr-3" />
                        <span className="text-sm font-medium text-slate-700">Ver Relatórios</span>
                    </button>
                </div>
            </div>
        </div>
    )
}
