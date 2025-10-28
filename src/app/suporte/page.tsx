"use client"

import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import {
    AlertCircle,
    BarChart3,
    Bell,
    BookOpen,
    CheckCircle,
    Clock,
    Download,
    Edit,
    Eye,
    FileText,
    GraduationCap,
    HelpCircle,
    Mail,
    MessageCircle,
    Phone,
    Search,
    Settings,
    Shield,
    Upload,
    UserCheck,
    Users
} from "lucide-react"
import { useState } from "react"

export default function SuportePage() {
    const [activeTab, setActiveTab] = useState("overview")
    const [searchQuery, setSearchQuery] = useState("")

    const faqItems = [
        {
            question: "Como faço para me cadastrar no sistema?",
            answer: "Acesse a página de cadastro, preencha todos os dados solicitados incluindo seu R.A., curso e tipo de estágio. Após o cadastro, aguarde a aprovação do administrador."
        },
        {
            question: "Esqueci minha senha, como recuperar?",
            answer: "Na página de login, clique em 'Esqueci minha senha' e siga as instruções enviadas por email para redefinir sua senha."
        },
        {
            question: "Quais documentos preciso enviar?",
            answer: "Dependendo do tipo de estágio, você precisará enviar: Termo de Compromisso, Plano de Estágio, Relatórios de Atividades e Certificado de Conclusão. Consulte os modelos disponíveis."
        },
        {
            question: "Como acompanho o status dos meus documentos?",
            answer: "Após fazer login, acesse 'Meus Documentos' para visualizar o status de cada documento enviado: Pendente, Em Análise, Aprovado ou Reprovado."
        },
        {
            question: "Posso editar um documento já enviado?",
            answer: "Não é possível editar documentos já enviados. Se houver necessidade de correção, entre em contato com o coordenador do seu curso."
        },
        {
            question: "Como funciona a aprovação de documentos?",
            answer: "Os documentos são analisados pelo coordenador do curso, que pode aprovar, reprovar ou solicitar correções. Você receberá notificações sobre as mudanças de status."
        }
    ]

    const tutorials = [
        {
            title: "Primeiro Acesso",
            description: "Como fazer login e navegar pelo sistema",
            steps: [
                "Acesse a página de login",
                "Digite seu email e senha",
                "Clique em 'Entrar'",
                "Explore o dashboard principal"
            ],
            icon: UserCheck
        },
        {
            title: "Enviar Documentos",
            description: "Como fazer upload de documentos de estágio",
            steps: [
                "Acesse 'Meus Documentos'",
                "Clique em 'Enviar Documento'",
                "Selecione o tipo de documento",
                "Faça upload do arquivo PDF",
                "Aguarde a confirmação"
            ],
            icon: Upload
        },
        {
            title: "Acompanhar Status",
            description: "Como verificar o andamento dos documentos",
            steps: [
                "Vá para 'Meus Documentos'",
                "Visualize a tabela de documentos",
                "Verifique a coluna 'Status'",
                "Clique no documento para mais detalhes"
            ],
            icon: Eye
        },
        {
            title: "Baixar Modelos",
            description: "Como obter modelos de documentos",
            steps: [
                "Acesse 'Modelos' no menu",
                "Escolha o tipo de documento",
                "Clique em 'Baixar'",
                "Preencha o modelo baixado"
            ],
            icon: Download
        }
    ]

    const userGuides = [
        {
            role: "Aluno",
            icon: GraduationCap,
            color: "blue",
            features: [
                {
                    title: "Dashboard",
                    description: "Visão geral dos seus documentos e status",
                    icon: BarChart3
                },
                {
                    title: "Meus Documentos",
                    description: "Envie e acompanhe seus documentos de estágio",
                    icon: FileText
                },
                {
                    title: "Modelos",
                    description: "Baixe modelos atualizados de documentos",
                    icon: Download
                },
                {
                    title: "Notificações",
                    description: "Receba alertas sobre mudanças de status",
                    icon: Bell
                }
            ]
        },
        {
            role: "Coordenador",
            icon: UserCheck,
            color: "green",
            features: [
                {
                    title: "Buscar Alunos",
                    description: "Localize alunos por R.A. ou nome",
                    icon: Search
                },
                {
                    title: "Aprovar Documentos",
                    description: "Analise e aprove documentos dos alunos",
                    icon: CheckCircle
                },
                {
                    title: "Relatórios",
                    description: "Gere relatórios de progresso do curso",
                    icon: BarChart3
                },
                {
                    title: "Gerenciar Modelos",
                    description: "Atualize modelos de documentos",
                    icon: Edit
                }
            ]
        },
        {
            role: "Administrador",
            icon: Settings,
            color: "purple",
            features: [
                {
                    title: "Usuários",
                    description: "Gerencie todos os usuários do sistema",
                    icon: Users
                },
                {
                    title: "Permissões",
                    description: "Configure permissões e roles",
                    icon: Shield
                },
                {
                    title: "Cursos",
                    description: "Administre cursos e coordenadores",
                    icon: GraduationCap
                },
                {
                    title: "Estatísticas",
                    description: "Acesse relatórios completos do sistema",
                    icon: BarChart3
                }
            ]
        }
    ]

    const contactInfo = [
        {
            title: "Email de Suporte",
            value: "suporte@fatec.edu.br",
            icon: Mail,
            description: "Para dúvidas técnicas e problemas"
        },
        {
            title: "Telefone",
            value: "(16) 3409-7600",
            icon: Phone,
            description: "Horário: 8h às 17h (seg-sex)"
        },
        {
            title: "WhatsApp",
            value: "(16) 99999-9999",
            icon: MessageCircle,
            description: "Suporte rápido via mensagem"
        }
    ]

    const filteredFaq = faqItems.filter(item => 
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )

    return (
        <div className="bg-gray-50 min-h-screen text-slate-700 font-sans">
            <Navbar />

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            Central de Suporte
                        </span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
                        Encontre respostas para suas dúvidas, tutoriais e guias completos para usar o sistema de estágio da FATEC.
                    </p>
                </div>

                {/* Navigation Tabs */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {[
                        { id: "overview", label: "Visão Geral", icon: BookOpen },
                        { id: "tutorials", label: "Tutoriais", icon: GraduationCap },
                        { id: "faq", label: "Perguntas Frequentes", icon: HelpCircle },
                        { id: "guides", label: "Guias por Perfil", icon: Users },
                        { id: "contact", label: "Contato", icon: Phone }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                                activeTab === tab.id
                                    ? "bg-blue-600 text-white shadow-lg"
                                    : "bg-white text-slate-600 hover:bg-blue-50 border border-slate-200"
                            }`}
                        >
                            <tab.icon className="w-5 h-5" />
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Overview Tab */}
                {activeTab === "overview" && (
                    <div className="space-y-12">
                        {/* System Overview */}
                        <section className="bg-white rounded-2xl p-8 shadow-sm">
                            <h2 className="text-3xl font-bold text-slate-900 mb-6">Sobre o Sistema</h2>
                            <div className="grid md:grid-cols-2 gap-8">
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-800 mb-4">O que é o Sistema de Controle de Estágio?</h3>
                                    <p className="text-slate-600 mb-4">
                                        Uma plataforma digital desenvolvida pela FATEC para gerenciar todo o processo de estágios supervisionados e equivalências. 
                                        O sistema permite o controle completo de documentos, acompanhamento de status e geração de relatórios.
                                    </p>
                                    <ul className="space-y-2 text-slate-600">
                                        <li className="flex items-center">
                                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                            Gestão completa de documentos
                                        </li>
                                        <li className="flex items-center">
                                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                            Acompanhamento em tempo real
                                        </li>
                                        <li className="flex items-center">
                                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                            Múltiplos perfis de usuário
                                        </li>
                                        <li className="flex items-center">
                                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                            Relatórios e analytics
                                        </li>
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-800 mb-4">Principais Benefícios</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-start">
                                            <Clock className="w-6 h-6 text-blue-600 mr-3 mt-1" />
                                            <div>
                                                <h4 className="font-semibold text-slate-800">Economia de Tempo</h4>
                                                <p className="text-slate-600 text-sm">Processo digitalizado reduz tempo de tramitação em até 70%</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start">
                                            <Shield className="w-6 h-6 text-green-600 mr-3 mt-1" />
                                            <div>
                                                <h4 className="font-semibold text-slate-800">Segurança</h4>
                                                <p className="text-slate-600 text-sm">Documentos protegidos com criptografia e backup automático</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start">
                                            <FileText className="w-6 h-6 text-purple-600 mr-3 mt-1" />
                                            <div>
                                                <h4 className="font-semibold text-slate-800">Organização</h4>
                                                <p className="text-slate-600 text-sm">Todos os documentos centralizados e facilmente localizáveis</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Quick Start */}
                        <section className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
                            <h2 className="text-3xl font-bold text-slate-900 mb-6">Começando a Usar</h2>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="bg-white p-6 rounded-xl">
                                    <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                                        <span className="text-2xl font-bold text-blue-600">1</span>
                                    </div>
                                    <h3 className="text-lg font-semibold text-slate-800 mb-2">Cadastre-se</h3>
                                    <p className="text-slate-600 text-sm">Crie sua conta com seus dados acadêmicos</p>
                                </div>
                                <div className="bg-white p-6 rounded-xl">
                                    <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                                        <span className="text-2xl font-bold text-green-600">2</span>
                                    </div>
                                    <h3 className="text-lg font-semibold text-slate-800 mb-2">Aguarde Aprovação</h3>
                                    <p className="text-slate-600 text-sm">Seu cadastro será analisado pelo administrador</p>
                                </div>
                                <div className="bg-white p-6 rounded-xl">
                                    <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
                                        <span className="text-2xl font-bold text-purple-600">3</span>
                                    </div>
                                    <h3 className="text-lg font-semibold text-slate-800 mb-2">Comece a Usar</h3>
                                    <p className="text-slate-600 text-sm">Acesse o sistema e envie seus documentos</p>
                                </div>
                            </div>
                        </section>
                    </div>
                )}

                {/* Tutorials Tab */}
                {activeTab === "tutorials" && (
                    <div className="space-y-8">
                        <h2 className="text-3xl font-bold text-slate-900 text-center mb-8">Tutoriais Passo a Passo</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            {tutorials.map((tutorial, index) => (
                                <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                                    <div className="flex items-center mb-4">
                                        <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mr-4">
                                            <tutorial.icon className="w-6 h-6 text-blue-600" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-semibold text-slate-800">{tutorial.title}</h3>
                                            <p className="text-slate-600">{tutorial.description}</p>
                                        </div>
                                    </div>
                                    <ol className="space-y-2">
                                        {tutorial.steps.map((step, stepIndex) => (
                                            <li key={stepIndex} className="flex items-start">
                                                <span className="flex items-center justify-center w-6 h-6 bg-slate-100 rounded-full text-sm font-semibold text-slate-600 mr-3 mt-0.5">
                                                    {stepIndex + 1}
                                                </span>
                                                <span className="text-slate-600">{step}</span>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* FAQ Tab */}
                {activeTab === "faq" && (
                    <div className="space-y-8">
                        <div className="text-center">
                            <h2 className="text-3xl font-bold text-slate-900 mb-4">Perguntas Frequentes</h2>
                            <p className="text-slate-600 mb-8">Encontre respostas para as dúvidas mais comuns</p>
                            
                            {/* Search */}
                            <div className="max-w-md mx-auto">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                                    <input
                                        type="text"
                                        placeholder="Buscar perguntas..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {filteredFaq.map((item, index) => (
                                <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                                    <h3 className="text-lg font-semibold text-slate-800 mb-3">{item.question}</h3>
                                    <p className="text-slate-600">{item.answer}</p>
                                </div>
                            ))}
                        </div>

                        {filteredFaq.length === 0 && searchQuery && (
                            <div className="text-center py-12">
                                <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                                <p className="text-slate-600">Nenhuma pergunta encontrada para "{searchQuery}"</p>
                            </div>
                        )}
                    </div>
                )}

                {/* User Guides Tab */}
                {activeTab === "guides" && (
                    <div className="space-y-8">
                        <h2 className="text-3xl font-bold text-slate-900 text-center mb-8">Guias por Perfil de Usuário</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {userGuides.map((guide, index) => (
                                <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                                    <div className="flex items-center mb-6">
                                        <div className={`flex items-center justify-center w-16 h-16 bg-${guide.color}-100 rounded-2xl mr-4`}>
                                            <guide.icon className={`w-8 h-8 text-${guide.color}-600`} />
                                        </div>
                                        <h3 className="text-2xl font-bold text-slate-800">{guide.role}</h3>
                                    </div>
                                    <div className="space-y-4">
                                        {guide.features.map((feature, featureIndex) => (
                                            <div key={featureIndex} className="flex items-start">
                                                <div className={`flex items-center justify-center w-10 h-10 bg-${guide.color}-50 rounded-lg mr-3`}>
                                                    <feature.icon className={`w-5 h-5 text-${guide.color}-600`} />
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold text-slate-800">{feature.title}</h4>
                                                    <p className="text-slate-600 text-sm">{feature.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Contact Tab */}
                {activeTab === "contact" && (
                    <div className="space-y-8">
                        <h2 className="text-3xl font-bold text-slate-900 text-center mb-8">Entre em Contato</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {contactInfo.map((contact, index) => (
                                <div key={index} className="bg-white rounded-xl p-6 shadow-sm text-center">
                                    <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mx-auto mb-4">
                                        <contact.icon className="w-8 h-8 text-blue-600" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-slate-800 mb-2">{contact.title}</h3>
                                    <p className="text-lg font-medium text-blue-600 mb-2">{contact.value}</p>
                                    <p className="text-slate-600 text-sm">{contact.description}</p>
                                </div>
                            ))}
                        </div>

                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 text-center">
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Precisa de Ajuda Imediata?</h3>
                            <p className="text-slate-600 mb-6">
                                Nossa equipe de suporte está disponível para ajudar com qualquer dúvida ou problema técnico.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <a 
                                    href="mailto:suporte@fatec.edu.br"
                                    className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all"
                                >
                                    Enviar Email
                                </a>
                                <a 
                                    href="https://wa.me/5516999999999"
                                    className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all"
                                >
                                    WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    )
}
