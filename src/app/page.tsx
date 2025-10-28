"use client"

import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import { BarChart3, BookOpen, CheckCircle, Clock, FileText, GraduationCap, Settings, Shield, UserCheck, Users } from "lucide-react"
import { useState } from "react"


export default function SistemaEstagioPage() {
    const [activeTab, setActiveTab] = useState("aluno")

    return (
        <div className="bg-gray-50 min-h-screen text-slate-700 font-sans">
            <Navbar />

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Sistema de Controle de Estágio</span>
                        <br />
                        FATEC
                    </h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
                        Gerencie documentos, acompanhe progresso e simplifique o processo de estágio supervisionado e equivalência de forma digital e eficiente.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a 
                            href="/login"
                            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl text-center"
                        >
                            Acessar Sistema
                        </a>
                        <a 
                            href="/saiba-mais"
                            className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all text-center"
                        >
                            Saiba Mais
                        </a>
                    </div>
                </div>

                {/* Features Overview */}
                <section className="py-16">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-4">Funcionalidades do Sistema</h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Uma plataforma completa para gerenciar todos os aspectos do estágio acadêmico
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 mb-12">
                        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
                            <div className="flex items-center justify-center w-16 h-16 mx-auto bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl mb-6">
                                <FileText className="w-8 h-8 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-4">Gestão de Documentos</h3>
                            <p className="text-slate-600">
                                Controle completo de documentos de estágio: termos, planos, relatórios e certificados com status em tempo real.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
                            <div className="flex items-center justify-center w-16 h-16 mx-auto bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl mb-6">
                                <Users className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-4">Múltiplos Perfis</h3>
                            <p className="text-slate-600">
                                Interface personalizada para alunos, coordenadores e administradores com permissões específicas.
                            </p>
                        </div>

                        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
                            <div className="flex items-center justify-center w-16 h-16 mx-auto bg-gradient-to-br from-purple-100 to-violet-100 rounded-2xl mb-6">
                                <BarChart3 className="w-8 h-8 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-4">Relatórios e Analytics</h3>
                            <p className="text-slate-600">
                                Acompanhe métricas, progresso dos alunos e gere relatórios detalhados para coordenação.
                            </p>
                        </div>
                    </div>
                </section>

                {/* User Types Section */}
                <section className="py-16 bg-white rounded-2xl shadow-sm">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-4">Perfis de Usuário</h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Diferentes níveis de acesso para atender todas as necessidades do processo de estágio
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Aluno */}
                        <div className={`p-6 rounded-xl border-2 transition-all cursor-pointer ${activeTab === "aluno" ? "border-blue-500 bg-blue-50" : "border-slate-200 hover:border-blue-300"}`}
                             onClick={() => setActiveTab("aluno")}>
                            <div className="flex items-center mb-4">
                                <GraduationCap className="w-8 h-8 text-blue-600 mr-3" />
                                <h3 className="text-xl font-bold text-slate-800">Aluno</h3>
                            </div>
                            <ul className="space-y-2 text-slate-600">
                                <li className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    Visualizar documentos pendentes
                                </li>
                                <li className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    Upload de documentos
                                </li>
                                <li className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    Acompanhar status
                                </li>
                                <li className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    Modelos de documentos
                                </li>
                            </ul>
                        </div>

                        {/* Coordenador */}
                        <div className={`p-6 rounded-xl border-2 transition-all cursor-pointer ${activeTab === "coordenador" ? "border-blue-500 bg-blue-50" : "border-slate-200 hover:border-blue-300"}`}
                             onClick={() => setActiveTab("coordenador")}>
                            <div className="flex items-center mb-4">
                                <UserCheck className="w-8 h-8 text-green-600 mr-3" />
                                <h3 className="text-xl font-bold text-slate-800">Coordenador</h3>
                            </div>
                            <ul className="space-y-2 text-slate-600">
                                <li className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    Buscar por aluno/R.A
                                </li>
                                <li className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    Aprovar documentos
                                </li>
                                <li className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    Relatórios de progresso
                                </li>
                                <li className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    Gerenciar modelos
                                </li>
                            </ul>
                        </div>

                        {/* Administrador */}
                        <div className={`p-6 rounded-xl border-2 transition-all cursor-pointer ${activeTab === "admin" ? "border-blue-500 bg-blue-50" : "border-slate-200 hover:border-blue-300"}`}
                             onClick={() => setActiveTab("admin")}>
                            <div className="flex items-center mb-4">
                                <Settings className="w-8 h-8 text-purple-600 mr-3" />
                                <h3 className="text-xl font-bold text-slate-800">Administrador</h3>
                            </div>
                            <ul className="space-y-2 text-slate-600">
                                <li className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    Gerenciar usuários
                                </li>
                                <li className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    Configurar permissões
                                </li>
                                <li className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    Relatórios completos
                                </li>
                                <li className="flex items-center">
                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                    Configurações do sistema
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>


                {/* Benefits Section */}
                <section className="py-16 bg-slate-100 rounded-2xl">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-4">Vantagens do Sistema</h2>
                        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                            Por que escolher nossa plataforma para gerenciar estágios?
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="flex items-center justify-center w-16 h-16 mx-auto bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl mb-4">
                                <Clock className="w-8 h-8 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-800 mb-2">Economia de Tempo</h3>
                            <p className="text-slate-600 text-sm">Processo digitalizado reduz tempo de tramitação em até 70%</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center w-16 h-16 mx-auto bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl mb-4">
                                <Shield className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-800 mb-2">Segurança</h3>
                            <p className="text-slate-600 text-sm">Documentos protegidos com criptografia e backup automático</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center w-16 h-16 mx-auto bg-gradient-to-br from-purple-100 to-violet-100 rounded-2xl mb-4">
                                <BookOpen className="w-8 h-8 text-purple-600" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-800 mb-2">Organização</h3>
                            <p className="text-slate-600 text-sm">Todos os documentos centralizados e facilmente localizáveis</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center w-16 h-16 mx-auto bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl mb-4">
                                <BarChart3 className="w-8 h-8 text-orange-600" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-800 mb-2">Relatórios</h3>
                            <p className="text-slate-600 text-sm">Dashboards e relatórios para acompanhamento detalhado</p>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-16 text-center">
                    <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-4">
                        Pronto para simplificar o controle de estágios?
                    </h2>
                  
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl">
                            Cadastrar
                        </button>
                        <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all">
                            Acessar Sistema
                        </button>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}
