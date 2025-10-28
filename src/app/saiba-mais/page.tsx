"use client"

import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import { ArrowLeft, Award, BookOpen, CheckCircle, Clock, Download, Eye, FileText, GraduationCap, Lock, Settings, Shield, Upload, Users } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function SaibaMaisPage() {
    const [activeTab, setActiveTab] = useState("overview")

    const features = [
        {
            icon: Users,
            title: "Gestão de Usuários",
            description: "Controle completo de usuários com diferentes níveis de acesso",
            details: [
                "Cadastro e gerenciamento de alunos, coordenadores e administradores",
                "Sistema de roles e permissões personalizáveis",
                "Controle de status (ativo, inativo, suspenso)",
                "Histórico de login e atividades"
            ]
        },
        {
            icon: FileText,
            title: "Gestão de Documentos",
            description: "Sistema completo para envio e controle de documentos de estágio",
            details: [
                "Upload seguro de documentos em PDF",
                "Controle de status (entregue, pendente, não-iniciado)",
                "Sistema de aprovação e reprovação",
                "Histórico de versões e alterações"
            ]
        },
        {
            icon: BookOpen,
            title: "Modelos de Documentos",
            description: "Templates padronizados para documentos de estágio",
            details: [
                "Modelos para estágio supervisionado e equivalência",
                "Download de templates atualizados",
                "Controle de versões dos modelos",
                "Instruções detalhadas de preenchimento"
            ]
        },
        {
            icon: Shield,
            title: "Sistema de Permissões",
            description: "Controle granular de acesso às funcionalidades",
            details: [
                "Permissões personalizáveis por cargo",
                "Controle de acesso a documentos e funcionalidades",
                "Auditoria de ações dos usuários",
                "Segurança em múltiplas camadas"
            ]
        },
        {
            icon: GraduationCap,
            title: "Gestão de Cursos",
            description: "Administração completa dos cursos e turmas",
            details: [
                "Cadastro e edição de cursos",
                "Controle de coordenadores por curso",
                "Estatísticas de alunos por curso",
                "Relatórios de desempenho"
            ]
        },
        {
            icon: Settings,
            title: "Configurações Avançadas",
            description: "Personalização completa do sistema",
            details: [
                "Configurações de segurança",
                "Personalização de interface",
                "Backup e recuperação de dados",
                "Logs de sistema e auditoria"
            ]
        }
    ]

    const userTypes = [
        {
            role: "Administrador",
            color: "blue",
            icon: Shield,
            description: "Acesso completo ao sistema com todas as funcionalidades",
            features: [
                "Gerenciar todos os usuários do sistema",
                "Configurar permissões e roles",
                "Administrar cursos e coordenadores",
                "Acessar relatórios e estatísticas",
                "Configurar modelos de documentos",
                "Auditoria completa do sistema"
            ]
        },
        {
            role: "Coordenador",
            color: "green",
            icon: GraduationCap,
            description: "Controle dos cursos e supervisão de documentos",
            features: [
                "Visualizar documentos dos alunos do curso",
                "Aprovar ou reprovar documentos",
                "Gerenciar modelos de documentos",
                "Acompanhar progresso dos alunos",
                "Gerar relatórios do curso",
                "Comunicar-se com alunos e supervisores"
            ]
        },
        {
            role: "Aluno",
            color: "purple",
            icon: Users,
            description: "Acesso às funcionalidades de envio e acompanhamento",
            features: [
                "Enviar documentos de estágio",
                "Acompanhar status dos documentos",
                "Baixar modelos atualizados",
                "Visualizar histórico de envios",
                "Receber notificações de status",
                "Acessar orientações e tutoriais"
            ]
        }
    ]

    const benefits = [
        {
            icon: Clock,
            title: "Eficiência",
            description: "Processo digitalizado reduz tempo de tramitação em até 70%"
        },
        {
            icon: Lock,
            title: "Segurança",
            description: "Dados protegidos com criptografia e controle de acesso"
        },
        {
            icon: Eye,
            title: "Transparência",
            description: "Acompanhamento em tempo real do status dos documentos"
        },
        {
            icon: Download,
            title: "Organização",
            description: "Arquivos centralizados e facilmente acessíveis"
        },
        {
            icon: Upload,
            title: "Mobilidade",
            description: "Acesso de qualquer lugar, a qualquer momento"
        },
        {
            icon: Award,
            title: "Qualidade",
            description: "Padronização e controle de qualidade dos documentos"
        }
    ]

    return (
        <div className="bg-gray-50 min-h-screen text-slate-700 font-sans">
            <Navbar />

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center mb-6">
                        <img src="/assets/icons/logo.png" alt="FATEC" width={80} height={80} />
                    </div>
                    <h1 className="text-4xl font-bold text-slate-900 mb-4">
                        Sistema de Gestão de Estágio
                    </h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        Uma solução completa e moderna para gerenciar todo o processo de estágio 
                        da FATEC, desde o envio de documentos até a aprovação final.
                    </p>
                </div>

                {/* Navigation Tabs */}
                <div className="flex flex-wrap justify-center mb-8">
                    <button
                        onClick={() => setActiveTab("overview")}
                        className={`px-6 py-3 rounded-lg font-medium transition-colors mr-2 mb-2 ${
                            activeTab === "overview"
                                ? "bg-blue-600 text-white"
                                : "bg-white text-slate-600 hover:bg-blue-50"
                        }`}
                    >
                        Visão Geral
                    </button>
                    <button
                        onClick={() => setActiveTab("features")}
                        className={`px-6 py-3 rounded-lg font-medium transition-colors mr-2 mb-2 ${
                            activeTab === "features"
                                ? "bg-blue-600 text-white"
                                : "bg-white text-slate-600 hover:bg-blue-50"
                        }`}
                    >
                        Funcionalidades
                    </button>
                    <button
                        onClick={() => setActiveTab("users")}
                        className={`px-6 py-3 rounded-lg font-medium transition-colors mr-2 mb-2 ${
                            activeTab === "users"
                                ? "bg-blue-600 text-white"
                                : "bg-white text-slate-600 hover:bg-blue-50"
                        }`}
                    >
                        Tipos de Usuário
                    </button>
                    <button
                        onClick={() => setActiveTab("benefits")}
                        className={`px-6 py-3 rounded-lg font-medium transition-colors mr-2 mb-2 ${
                            activeTab === "benefits"
                                ? "bg-blue-600 text-white"
                                : "bg-white text-slate-600 hover:bg-blue-50"
                        }`}
                    >
                        Benefícios
                    </button>
                </div>

                {/* Overview Tab */}
                {activeTab === "overview" && (
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                            <h2 className="text-2xl font-bold text-slate-900 mb-6">Sobre o Sistema</h2>
                            <div className="grid md:grid-cols-2 gap-8">
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-900 mb-4">O que é?</h3>
                                    <p className="text-slate-600 mb-4">
                                        O Sistema de Gestão de Estágio da FATEC é uma plataforma digital 
                                        desenvolvida para modernizar e otimizar todo o processo de estágio 
                                        supervisionado e equivalência de estágio.
                                    </p>
                                    <p className="text-slate-600">
                                        Com interface intuitiva e funcionalidades robustas, o sistema 
                                        facilita a comunicação entre alunos, coordenadores e administradores, 
                                        garantindo maior eficiência e controle do processo.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Objetivos</h3>
                                    <ul className="space-y-2">
                                        <li className="flex items-start">
                                            <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                            <span className="text-slate-600">Digitalizar o processo de estágio</span>
                                        </li>
                                        <li className="flex items-start">
                                            <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                            <span className="text-slate-600">Reduzir tempo de tramitação</span>
                                        </li>
                                        <li className="flex items-start">
                                            <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                            <span className="text-slate-600">Garantir segurança dos dados</span>
                                        </li>
                                        <li className="flex items-start">
                                            <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                            <span className="text-slate-600">Melhorar experiência do usuário</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Features Tab */}
                {activeTab === "features" && (
                    <div className="max-w-6xl mx-auto">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {features.map((feature, index) => {
                                const Icon = feature.icon
                                return (
                                    <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                                        <div className="flex items-center mb-4">
                                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                                                <Icon className="w-6 h-6 text-blue-600" />
                                            </div>
                                            <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
                                        </div>
                                        <p className="text-slate-600 mb-4">{feature.description}</p>
                                        <ul className="space-y-2">
                                            {feature.details.map((detail, detailIndex) => (
                                                <li key={detailIndex} className="flex items-start text-sm text-slate-600">
                                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                                    {detail}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                )}

                {/* Users Tab */}
                {activeTab === "users" && (
                    <div className="max-w-6xl mx-auto">
                        <div className="grid md:grid-cols-3 gap-8">
                            {userTypes.map((userType, index) => {
                                const Icon = userType.icon
                                const colorClasses = {
                                    blue: "bg-blue-100 text-blue-600",
                                    green: "bg-green-100 text-green-600",
                                    purple: "bg-purple-100 text-purple-600"
                                }
                                return (
                                    <div key={index} className="bg-white rounded-xl shadow-lg p-6">
                                        <div className="text-center mb-6">
                                            <div className={`w-16 h-16 ${colorClasses[userType.color as keyof typeof colorClasses]} rounded-full flex items-center justify-center mx-auto mb-4`}>
                                                <Icon className="w-8 h-8" />
                                            </div>
                                            <h3 className="text-xl font-semibold text-slate-900 mb-2">{userType.role}</h3>
                                            <p className="text-slate-600">{userType.description}</p>
                                        </div>
                                        <ul className="space-y-3">
                                            {userType.features.map((feature, featureIndex) => (
                                                <li key={featureIndex} className="flex items-start">
                                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                                    <span className="text-slate-600">{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                )}

                {/* Benefits Tab */}
                {activeTab === "benefits" && (
                    <div className="max-w-6xl mx-auto">
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {benefits.map((benefit, index) => {
                                const Icon = benefit.icon
                                return (
                                    <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
                                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Icon className="w-8 h-8 text-white" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-slate-900 mb-2">{benefit.title}</h3>
                                        <p className="text-slate-600">{benefit.description}</p>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                )}

                {/* Call to Action */}
                <div className="max-w-4xl mx-auto mt-12">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-center text-white">
                        <h2 className="text-2xl font-bold mb-4">Pronto para começar?</h2>
                        <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                            Acesse o sistema e descubra como podemos transformar o processo de estágio 
                            da sua instituição. Cadastre-se agora e tenha acesso a todas as funcionalidades.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/cadastro"
                                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                            >
                                Cadastrar-se
                            </Link>
                            <Link
                                href="/login"
                                className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
                            >
                                Fazer Login
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            {/* Voltar para Home */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-8">
                <div className="text-center">
                    <Link
                        href="/"
                        className="inline-flex items-center text-slate-600 hover:text-slate-800 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Voltar para a página inicial
                    </Link>
                </div>
            </div>

            <Footer />
        </div>
    )
}
