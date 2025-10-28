"use client"

import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import { 
    Shield, 
    Eye, 
    Lock, 
    Database, 
    UserCheck, 
    AlertTriangle,
    CheckCircle,
    FileText,
    Calendar,
    Mail
} from "lucide-react"

export default function PoliticaPrivacidadePage() {
    const lastUpdated = "15 de Janeiro de 2025"

    const sections = [
        {
            title: "1. Informações que Coletamos",
            icon: Database,
            content: [
                {
                    subtitle: "Dados Pessoais",
                    items: [
                        "Nome completo",
                        "Endereço de email",
                        "Número de R.A. (Registro Acadêmico)",
                        "Curso matriculado",
                        "Período/semestre",
                        "Tipo de estágio (supervisionado ou equivalência)"
                    ]
                },
                {
                    subtitle: "Dados Acadêmicos",
                    items: [
                        "Informações do curso",
                        "Status acadêmico",
                        "Documentos de estágio enviados",
                        "Histórico de aprovações/reprovações"
                    ]
                },
                {
                    subtitle: "Dados de Uso",
                    items: [
                        "Logs de acesso ao sistema",
                        "Ações realizadas na plataforma",
                        "Endereço IP",
                        "Informações do navegador"
                    ]
                }
            ]
        },
        {
            title: "2. Como Utilizamos suas Informações",
            icon: Eye,
            content: [
                {
                    subtitle: "Finalidades Principais",
                    items: [
                        "Gerenciar o processo de estágio acadêmico",
                        "Controlar documentos e aprovações",
                        "Comunicar-se com alunos e coordenadores",
                        "Gerar relatórios acadêmicos"
                    ]
                },
                {
                    subtitle: "Finalidades Secundárias",
                    items: [
                        "Melhorar a experiência do usuário",
                        "Desenvolver novas funcionalidades",
                        "Garantir a segurança do sistema",
                        "Cumprir obrigações legais"
                    ]
                }
            ]
        },
        {
            title: "3. Compartilhamento de Dados",
            icon: UserCheck,
            content: [
                {
                    subtitle: "Com Quem Compartilhamos",
                    items: [
                        "Coordenadores de curso (apenas dados necessários)",
                        "Administradores do sistema",
                        "Autoridades competentes (quando exigido por lei)",
                        "Prestadores de serviços (sob contrato de confidencialidade)"
                    ]
                },
                {
                    subtitle: "Dados NÃO Compartilhados",
                    items: [
                        "Informações pessoais com terceiros não autorizados",
                        "Dados financeiros ou bancários",
                        "Informações médicas ou de saúde",
                        "Dados sensíveis sem consentimento expresso"
                    ]
                }
            ]
        },
        {
            title: "4. Segurança dos Dados",
            icon: Lock,
            content: [
                {
                    subtitle: "Medidas de Proteção",
                    items: [
                        "Criptografia de dados em trânsito e em repouso",
                        "Controle de acesso baseado em perfis",
                        "Backup regular e seguro dos dados",
                        "Monitoramento de atividades suspeitas"
                    ]
                },
                {
                    subtitle: "Responsabilidades",
                    items: [
                        "Manutenção de sistemas atualizados",
                        "Treinamento da equipe em segurança",
                        "Auditoria regular de acessos",
                        "Notificação de incidentes de segurança"
                    ]
                }
            ]
        },
        {
            title: "5. Seus Direitos",
            icon: Shield,
            content: [
                {
                    subtitle: "Direitos do Titular",
                    items: [
                        "Acesso aos seus dados pessoais",
                        "Correção de dados incorretos",
                        "Exclusão de dados desnecessários",
                        "Portabilidade dos dados",
                        "Revogação do consentimento"
                    ]
                },
                {
                    subtitle: "Como Exercer seus Direitos",
                    items: [
                        "Entre em contato via email: privacidade@fatec.edu.br",
                        "Solicite formalmente a ação desejada",
                        "Aguarde resposta em até 15 dias úteis",
                        "Em caso de recusa, justificativa será fornecida"
                    ]
                }
            ]
        },
        {
            title: "6. Retenção de Dados",
            icon: Calendar,
            content: [
                {
                    subtitle: "Prazos de Armazenamento",
                    items: [
                        "Dados acadêmicos: 5 anos após conclusão do curso",
                        "Logs de sistema: 2 anos",
                        "Documentos de estágio: 10 anos",
                        "Dados de usuários inativos: 3 anos"
                    ]
                },
                {
                    subtitle: "Critérios de Exclusão",
                    items: [
                        "Conclusão do curso e período de retenção",
                        "Solicitação do titular",
                        "Cumprimento de obrigação legal",
                        "Dados desnecessários para as finalidades"
                    ]
                }
            ]
        }
    ]

    return (
        <div className="bg-gray-50 min-h-screen text-slate-700 font-sans">
            <Navbar />

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center w-20 h-20 bg-blue-100 rounded-2xl mx-auto mb-6">
                        <Shield className="w-10 h-10 text-blue-600" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            Política de Privacidade
                        </span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-4">
                        Esta política descreve como coletamos, usamos e protegemos suas informações pessoais no Sistema de Controle de Estágio da FATEC.
                    </p>
                    <div className="flex items-center justify-center gap-2 text-slate-500">
                        <Calendar className="w-5 h-5" />
                        <span>Última atualização: {lastUpdated}</span>
                    </div>
                </div>

                {/* Introduction */}
                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 mb-12">
                    <div className="flex items-start">
                        <AlertTriangle className="w-6 h-6 text-blue-600 mr-3 mt-1" />
                        <div>
                            <h2 className="text-xl font-semibold text-slate-800 mb-3">Importante</h2>
                            <p className="text-slate-600 mb-4">
                                A FATEC Franca está comprometida com a proteção da privacidade e dos dados pessoais de todos os usuários do sistema. 
                                Esta política está em conformidade com a Lei Geral de Proteção de Dados (LGPD) e outras legislações aplicáveis.
                            </p>
                            <p className="text-slate-600">
                                Ao utilizar nosso sistema, você concorda com os termos desta política de privacidade.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Content Sections */}
                <div className="space-y-12">
                    {sections.map((section, index) => (
                        <section key={index} className="bg-white rounded-2xl p-8 shadow-sm">
                            <div className="flex items-center mb-6">
                                <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mr-4">
                                    <section.icon className="w-6 h-6 text-blue-600" />
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900">{section.title}</h2>
                            </div>
                            
                            <div className="space-y-8">
                                {section.content.map((content, contentIndex) => (
                                    <div key={contentIndex}>
                                        <h3 className="text-lg font-semibold text-slate-800 mb-4">{content.subtitle}</h3>
                                        <ul className="space-y-3">
                                            {content.items.map((item, itemIndex) => (
                                                <li key={itemIndex} className="flex items-start">
                                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                                    <span className="text-slate-600">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>

                {/* Contact Information */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 mt-12">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Dúvidas sobre Privacidade?</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="text-center">
                            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mx-auto mb-4">
                                <Mail className="w-8 h-8 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-800 mb-2">Encarregado de Dados (DPO)</h3>
                            <p className="text-blue-600 font-medium mb-2">dpo@fatec.edu.br</p>
                            <p className="text-slate-600 text-sm">Para questões sobre proteção de dados</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-2xl mx-auto mb-4">
                                <FileText className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-800 mb-2">Suporte Técnico</h3>
                            <p className="text-green-600 font-medium mb-2">suporte@fatec.edu.br</p>
                            <p className="text-slate-600 text-sm">Para questões técnicas do sistema</p>
                        </div>
                    </div>
                </div>

                {/* Legal Notice */}
                <div className="bg-slate-100 rounded-xl p-6 mt-8">
                    <h3 className="text-lg font-semibold text-slate-800 mb-3">Aviso Legal</h3>
                    <p className="text-slate-600 text-sm">
                        Esta política de privacidade pode ser atualizada periodicamente. Recomendamos que você revise esta página 
                        regularmente para se manter informado sobre como protegemos suas informações. Alterações significativas 
                        serão comunicadas através do sistema ou por email.
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    )
}
