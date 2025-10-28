"use client"

import { BarChart3, FileText, CheckCircle, Clock, AlertCircle, TrendingUp, Calendar, GraduationCap, Loader2, RefreshCw } from "lucide-react"
import { useAlunoDashboard } from "@/hooks/useAlunoDashboard"

export default function AlunoDashboard() {
    const { data, loading, error, refreshData } = useAlunoDashboard()

    // Loading state
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="flex flex-col items-center">
                    <Loader2 className="w-8 h-8 animate-spin text-blue-600 mb-4" />
                    <p className="text-slate-600">Carregando dashboard...</p>
                </div>
            </div>
        )
    }

    // Error state
    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <AlertCircle className="w-5 h-5 text-red-400 mr-3" />
                        <div>
                            <h3 className="text-sm font-medium text-red-800">Erro ao carregar dashboard</h3>
                            <p className="text-sm text-red-700 mt-1">{error}</p>
                        </div>
                    </div>
                    <button
                        onClick={refreshData}
                        className="flex items-center text-red-600 hover:text-red-800"
                    >
                        <RefreshCw className="w-4 h-4 mr-1" />
                        Tentar novamente
                    </button>
                </div>
            </div>
        )
    }

    if (!data) {
        return (
            <div className="text-center py-8">
                <p className="text-slate-600">Nenhum dado disponível</p>
            </div>
        )
    }

    // Dados dinâmicos baseados na API
    const stats = [
        {
            title: "Meus Documentos",
            value: data.estatisticas.totalDocumentos.toString(),
            change: data.estatisticas.totalDocumentos > 0 ? "+" + data.estatisticas.totalDocumentos : "0",
            changeType: data.estatisticas.totalDocumentos > 0 ? "positive" : "neutral",
            icon: FileText,
            color: "blue"
        },
        {
            title: "Em Análise",
            value: data.estatisticas.documentosEmAnalise.toString(),
            change: data.estatisticas.documentosEmAnalise > 0 ? "+" + data.estatisticas.documentosEmAnalise : "0",
            changeType: data.estatisticas.documentosEmAnalise > 0 ? "positive" : "neutral",
            icon: Clock,
            color: "yellow"
        },
        {
            title: "Aprovados",
            value: data.estatisticas.documentosAprovados.toString(),
            change: data.estatisticas.documentosAprovados > 0 ? "+" + data.estatisticas.documentosAprovados : "0",
            changeType: data.estatisticas.documentosAprovados > 0 ? "positive" : "neutral",
            icon: CheckCircle,
            color: "green"
        },
        {
            title: "Reprovados",
            value: data.estatisticas.documentosReprovados.toString(),
            change: data.estatisticas.documentosReprovados > 0 ? "+" + data.estatisticas.documentosReprovados : "0",
            changeType: data.estatisticas.documentosReprovados > 0 ? "negative" : "neutral",
            icon: AlertCircle,
            color: "red"
        }
    ]

    const recentActivities = data.atividadesRecentes

    // Modelos disponíveis para download
    const modelosDisponiveis = data.modelosDisponiveis

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 text-white">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold mb-2">Olá, {data.aluno.name}!</h1>
                        <p className="text-blue-100 mb-4">Bem-vindo ao seu painel de estágio</p>
                        <div className="flex items-center space-x-4 text-sm">
                            {data.aluno.course && (
                                <div className="flex items-center">
                                    <GraduationCap className="w-4 h-4 mr-1" />
                                    <span>{data.aluno.course}</span>
                                </div>
                            )}
                            {data.aluno.ra && (
                                <div className="flex items-center">
                                    <FileText className="w-4 h-4 mr-1" />
                                    <span>R.A: {data.aluno.ra}</span>
                                </div>
                            )}
                            <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-1" />
                                <span>Status: {data.aluno.status}</span>
                            </div>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center justify-center w-24 h-24 bg-white/10 rounded-full">
                        <GraduationCap className="w-12 h-12" />
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => {
                    const Icon = stat.icon
                    return (
                        <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                                    <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
                                </div>
                                <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                                    <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                                </div>
                            </div>
                            <div className="mt-4 flex items-center">
                                <span className={`text-sm font-medium ${
                                    stat.changeType === 'positive' ? 'text-green-600' : 
                                    stat.changeType === 'negative' ? 'text-red-600' : 
                                    'text-slate-500'
                                }`}>
                                    {stat.change}
                                </span>
                                <span className="text-sm text-slate-500 ml-2">esta semana</span>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Activities */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-slate-900">Últimas Atividades</h3>
                        <TrendingUp className="w-5 h-5 text-slate-400" />
                    </div>
                    <div className="space-y-4">
                        {recentActivities.length > 0 ? (
                            recentActivities.map((activity) => (
                                <div key={activity.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                    <div className="flex items-center">
                                        <div className={`w-2 h-2 rounded-full mr-3 ${
                                            activity.type === 'success' ? 'bg-green-500' :
                                            activity.type === 'error' ? 'bg-red-500' :
                                            activity.type === 'pending' ? 'bg-yellow-500' :
                                            'bg-gray-400'
                                        }`}></div>
                                        <div>
                                            <p className="text-sm font-medium text-slate-900">{activity.document}</p>
                                            <p className="text-xs text-slate-500 capitalize">{activity.status}</p>
                                        </div>
                                    </div>
                                    <p className="text-xs text-slate-500">{activity.date}</p>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-8">
                                <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                                <p className="text-slate-500">Nenhuma atividade recente</p>
                                <p className="text-sm text-slate-400">Envie seu primeiro documento para começar</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Modelos Disponíveis */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-slate-900">Modelos Disponíveis</h3>
                        <FileText className="w-5 h-5 text-slate-400" />
                    </div>
                    <div className="space-y-4">
                        {modelosDisponiveis.length > 0 ? (
                            modelosDisponiveis.map((modelo) => (
                                <div key={modelo.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                    <div className="flex items-center">
                                        <div className={`w-2 h-2 rounded-full mr-3 ${
                                            modelo.type === 'supervisionado' ? 'bg-blue-500' :
                                            modelo.type === 'equivalencia' ? 'bg-green-500' :
                                            'bg-gray-400'
                                        }`}></div>
                                        <div>
                                            <p className="text-sm font-medium text-slate-900">{modelo.name}</p>
                                            <p className="text-xs text-slate-500">{modelo.type} • v{modelo.version}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span className="text-xs text-slate-500">{modelo.downloads} downloads</span>
                                        <button className="text-blue-600 hover:text-blue-800 text-xs font-medium">
                                            Baixar
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-8">
                                <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                                <p className="text-slate-500">Nenhum modelo disponível</p>
                                <p className="text-sm text-slate-400">Os modelos serão adicionados em breve</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Progress Overview */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-6">Progresso do Estágio</h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600">Documentos enviados</span>
                        <span className="text-sm font-semibold text-slate-900">
                            {data.estatisticas.documentosEnviados}/{data.totalModelos}
                        </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                        <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{
                                width: data.totalModelos > 0 
                                    ? `${(data.estatisticas.documentosEnviados / data.totalModelos) * 100}%` 
                                    : '0%'
                            }}
                        ></div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600">Documentos aprovados</span>
                        <span className="text-sm font-semibold text-slate-900">
                            {data.estatisticas.documentosAprovados}/{data.totalModelos}
                        </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                        <div 
                            className="bg-green-600 h-2 rounded-full" 
                            style={{
                                width: data.totalModelos > 0 
                                    ? `${(data.estatisticas.documentosAprovados / data.totalModelos) * 100}%` 
                                    : '0%'
                            }}
                        ></div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600">Progresso geral</span>
                        <span className="text-sm font-semibold text-slate-900">{data.estatisticas.progressoDocumentos}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                        <div 
                            className="bg-purple-600 h-2 rounded-full" 
                            style={{width: `${data.estatisticas.progressoDocumentos}%`}}
                        ></div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-4">Ações Rápidas</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <a href="/aluno/modelos" className="flex items-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                        <FileText className="w-8 h-8 text-blue-600 mr-3" />
                        <div>
                            <p className="font-medium text-slate-900">Baixar Modelos</p>
                            <p className="text-sm text-slate-500">Documentos necessários</p>
                        </div>
                    </a>
                    <a href="/aluno/meus-documentos" className="flex items-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                        <Clock className="w-8 h-8 text-green-600 mr-3" />
                        <div>
                            <p className="font-medium text-slate-900">Meus Documentos</p>
                            <p className="text-sm text-slate-500">Submeter documentos</p>
                        </div>
                    </a>
                </div>
            </div>
        </div>
    )
}
