"use client"

import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import { 
    Cookie, 
    Settings, 
    Shield, 
    Eye, 
    Database, 
    Clock,
    CheckCircle,
    AlertTriangle,
    Calendar,
    FileText,
    Mail,
    BarChart3
} from "lucide-react"
import { useState } from "react"

export default function PoliticaCookiesPage() {
    const [activeTab, setActiveTab] = useState("overview")
    const lastUpdated = "15 de Janeiro de 2025"

    const cookieTypes = [
        {
            category: "Cookies Essenciais",
            icon: Shield,
            color: "green",
            description: "Necessários para o funcionamento básico do sistema",
            examples: [
                "Autenticação de usuário",
                "Sessão de login",
                "Preferências de segurança",
                "Controle de acesso"
            ],
            retention: "Durante a sessão ou até logout"
        },
        {
            category: "Cookies de Funcionalidade",
            icon: Settings,
            color: "blue",
            description: "Melhoram a experiência do usuário",
            examples: [
                "Preferências de idioma",
                "Configurações de interface",
                "Lembrar preferências",
                "Personalização de layout"
            ],
            retention: "Até 1 ano"
        },
        {
            category: "Cookies de Análise",
            icon: BarChart3,
            color: "purple",
            description: "Coletam informações sobre o uso do sistema",
            examples: [
                "Páginas mais visitadas",
                "Tempo de permanência",
                "Erros de navegação",
                "Estatísticas de uso"
            ],
            retention: "Até 2 anos"
        },
        {
            category: "Cookies de Segurança",
            icon: Database,
            color: "red",
            description: "Protegem contra atividades maliciosas",
            examples: [
                "Detecção de tentativas de login",
                "Proteção contra CSRF",
                "Monitoramento de atividades suspeitas",
                "Controle de sessão seguro"
            ],
            retention: "Até 30 dias"
        }
    ]

    const cookieSettings = [
        {
            name: "Cookies Essenciais",
            description: "Necessários para o funcionamento do sistema",
            required: true,
            enabled: true
        },
        {
            name: "Cookies de Funcionalidade",
            description: "Melhoram sua experiência no sistema",
            required: false,
            enabled: false
        },
        {
            name: "Cookies de Análise",
            description: "Nos ajudam a entender como você usa o sistema",
            required: false,
            enabled: false
        },
        {
            name: "Cookies de Segurança",
            description: "Protegem sua conta e dados",
            required: true,
            enabled: true
        }
    ]

    const managementSteps = [
        {
            step: 1,
            title: "Configurações do Navegador",
            description: "Acesse as configurações de privacidade do seu navegador",
            details: [
                "Chrome: Configurações > Privacidade e segurança > Cookies",
                "Firefox: Opções > Privacidade e segurança > Cookies",
                "Safari: Preferências > Privacidade > Cookies",
                "Edge: Configurações > Cookies e permissões do site"
            ]
        },
        {
            step: 2,
            title: "Configurações do Sistema",
            description: "Use nosso painel de controle de cookies",
            details: [
                "Acesse as configurações de privacidade",
                "Selecione os tipos de cookies desejados",
                "Salve suas preferências",
                "Suas escolhas serão respeitadas"
            ]
        },
        {
            step: 3,
            title: "Exclusão Manual",
            description: "Remova cookies específicos se necessário",
            details: [
                "Identifique os cookies do domínio fatec.edu.br",
                "Exclua cookies individuais ou por categoria",
                "Limpe o cache do navegador",
                "Reinicie o navegador se necessário"
            ]
        }
    ]

    return (
        <div className="bg-gray-50 min-h-screen text-slate-700 font-sans">
            <Navbar />

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center w-20 h-20 bg-orange-100 rounded-2xl mx-auto mb-6">
                        <Cookie className="w-10 h-10 text-orange-600" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
                        <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                            Política de Cookies
                        </span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-4">
                        Esta política explica como utilizamos cookies e tecnologias similares no Sistema de Controle de Estágio da FATEC.
                    </p>
                    <div className="flex items-center justify-center gap-2 text-slate-500">
                        <Calendar className="w-5 h-5" />
                        <span>Última atualização: {lastUpdated}</span>
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {[
                        { id: "overview", label: "Visão Geral", icon: Eye },
                        { id: "types", label: "Tipos de Cookies", icon: Database },
                        { id: "management", label: "Gerenciamento", icon: Settings },
                        { id: "settings", label: "Configurações", icon: Shield }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                                activeTab === tab.id
                                    ? "bg-orange-600 text-white shadow-lg"
                                    : "bg-white text-slate-600 hover:bg-orange-50 border border-slate-200"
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
                        {/* What are Cookies */}
                        <section className="bg-white rounded-2xl p-8 shadow-sm">
                            <h2 className="text-3xl font-bold text-slate-900 mb-6">O que são Cookies?</h2>
                            <div className="grid md:grid-cols-2 gap-8">
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-800 mb-4">Definição</h3>
                                    <p className="text-slate-600 mb-4">
                                        Cookies são pequenos arquivos de texto armazenados no seu dispositivo quando você visita nosso site. 
                                        Eles nos ajudam a lembrar suas preferências e melhorar sua experiência.
                                    </p>
                                    <ul className="space-y-2 text-slate-600">
                                        <li className="flex items-center">
                                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                            Pequenos arquivos de texto
                                        </li>
                                        <li className="flex items-center">
                                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                            Armazenados no seu dispositivo
                                        </li>
                                        <li className="flex items-center">
                                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                            Melhoram a experiência do usuário
                                        </li>
                                        <li className="flex items-center">
                                            <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                            Podem ser gerenciados por você
                                        </li>
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-800 mb-4">Como Utilizamos</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-start">
                                            <Shield className="w-6 h-6 text-green-600 mr-3 mt-1" />
                                            <div>
                                                <h4 className="font-semibold text-slate-800">Segurança</h4>
                                                <p className="text-slate-600 text-sm">Proteção contra ataques e fraudes</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start">
                                            <Settings className="w-6 h-6 text-blue-600 mr-3 mt-1" />
                                            <div>
                                                <h4 className="font-semibold text-slate-800">Funcionalidade</h4>
                                                <p className="text-slate-600 text-sm">Lembrar suas preferências</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start">
                                            <BarChart3 className="w-6 h-6 text-purple-600 mr-3 mt-1" />
                                            <div>
                                                <h4 className="font-semibold text-slate-800">Análise</h4>
                                                <p className="text-slate-600 text-sm">Entender como você usa o sistema</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Important Notice */}
                        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-8">
                            <div className="flex items-start">
                                <AlertTriangle className="w-6 h-6 text-orange-600 mr-3 mt-1" />
                                <div>
                                    <h2 className="text-xl font-semibold text-slate-800 mb-3">Importante</h2>
                                    <p className="text-slate-600 mb-4">
                                        Alguns cookies são essenciais para o funcionamento do sistema e não podem ser desabilitados. 
                                        Outros são opcionais e você pode escolher aceitá-los ou não.
                                    </p>
                                    <p className="text-slate-600">
                                        Você pode alterar suas preferências de cookies a qualquer momento através das configurações do sistema.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Types Tab */}
                {activeTab === "types" && (
                    <div className="space-y-8">
                        <h2 className="text-3xl font-bold text-slate-900 text-center mb-8">Tipos de Cookies Utilizados</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            {cookieTypes.map((cookie, index) => (
                                <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                                    <div className="flex items-center mb-4">
                                        <div className={`flex items-center justify-center w-12 h-12 bg-${cookie.color}-100 rounded-xl mr-4`}>
                                            <cookie.icon className={`w-6 h-6 text-${cookie.color}-600`} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-semibold text-slate-800">{cookie.category}</h3>
                                            <p className="text-slate-600 text-sm">{cookie.description}</p>
                                        </div>
                                    </div>
                                    
                                    <div className="mb-4">
                                        <h4 className="font-semibold text-slate-800 mb-2">Exemplos de uso:</h4>
                                        <ul className="space-y-1">
                                            {cookie.examples.map((example, exampleIndex) => (
                                                <li key={exampleIndex} className="flex items-center text-sm text-slate-600">
                                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                                    {example}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    
                                    <div className="flex items-center justify-between bg-slate-50 rounded-lg p-3">
                                        <span className="text-sm font-medium text-slate-700">Retenção:</span>
                                        <span className="text-sm text-slate-600">{cookie.retention}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Management Tab */}
                {activeTab === "management" && (
                    <div className="space-y-8">
                        <h2 className="text-3xl font-bold text-slate-900 text-center mb-8">Como Gerenciar Cookies</h2>
                        <div className="space-y-8">
                            {managementSteps.map((step, index) => (
                                <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                                    <div className="flex items-start">
                                        <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-xl mr-4 mt-1">
                                            <span className="text-xl font-bold text-orange-600">{step.step}</span>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-xl font-semibold text-slate-800 mb-2">{step.title}</h3>
                                            <p className="text-slate-600 mb-4">{step.description}</p>
                                            <ul className="space-y-2">
                                                {step.details.map((detail, detailIndex) => (
                                                    <li key={detailIndex} className="flex items-start text-sm text-slate-600">
                                                        <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                                        {detail}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Settings Tab */}
                {activeTab === "settings" && (
                    <div className="space-y-8">
                        <h2 className="text-3xl font-bold text-slate-900 text-center mb-8">Configurações de Cookies</h2>
                        <div className="bg-white rounded-2xl p-8 shadow-sm">
                            <h3 className="text-xl font-semibold text-slate-800 mb-6">Suas Preferências</h3>
                            <div className="space-y-6">
                                {cookieSettings.map((setting, index) => (
                                    <div key={index} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                                        <div className="flex-1">
                                            <h4 className="font-semibold text-slate-800">{setting.name}</h4>
                                            <p className="text-slate-600 text-sm">{setting.description}</p>
                                            {setting.required && (
                                                <span className="inline-block bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full mt-2">
                                                    Obrigatório
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-center">
                                            <button
                                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                                    setting.enabled ? 'bg-orange-600' : 'bg-gray-200'
                                                }`}
                                                disabled={setting.required}
                                            >
                                                <span
                                                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                                        setting.enabled ? 'translate-x-6' : 'translate-x-1'
                                                    }`}
                                                />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="mt-8 p-4 bg-orange-50 rounded-lg">
                                <div className="flex items-start">
                                    <AlertTriangle className="w-5 h-5 text-orange-600 mr-2 mt-0.5" />
                                    <p className="text-sm text-slate-600">
                                        <strong>Nota:</strong> Cookies obrigatórios não podem ser desabilitados pois são necessários 
                                        para o funcionamento básico do sistema. Desabilitar cookies opcionais pode afetar algumas funcionalidades.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Contact Information */}
                <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8 mt-12">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Dúvidas sobre Cookies?</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="text-center">
                            <div className="flex items-center justify-center w-16 h-16 bg-orange-100 rounded-2xl mx-auto mb-4">
                                <Mail className="w-8 h-8 text-orange-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-800 mb-2">Suporte Técnico</h3>
                            <p className="text-orange-600 font-medium mb-2">suporte@fatec.edu.br</p>
                            <p className="text-slate-600 text-sm">Para questões sobre cookies e configurações</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center w-16 h-16 bg-red-100 rounded-2xl mx-auto mb-4">
                                <FileText className="w-8 h-8 text-red-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-800 mb-2">Política de Privacidade</h3>
                            <p className="text-red-600 font-medium mb-2">Mais informações sobre dados</p>
                            <p className="text-slate-600 text-sm">Consulte nossa política de privacidade completa</p>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
