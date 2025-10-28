"use client"

import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import { 
    FileText, 
    Shield, 
    AlertTriangle, 
    CheckCircle, 
    XCircle,
    UserCheck,
    Settings,
    Lock,
    Calendar,
    Mail,
    Scale,
    Users,
    Database,
    Eye
} from "lucide-react"

export default function TermosUsoPage() {
    const lastUpdated = "15 de Janeiro de 2025"
    const effectiveDate = "15 de Janeiro de 2025"

    const sections = [
        {
            title: "1. Aceitação dos Termos",
            icon: CheckCircle,
            content: [
                {
                    subtitle: "Aceitação Obrigatória",
                    items: [
                        "Ao acessar e utilizar o Sistema de Controle de Estágio, você concorda com estes termos",
                        "Se não concordar com qualquer parte dos termos, não deve usar o sistema",
                        "O uso do sistema constitui aceitação plena e irrestrita dos termos",
                        "Estes termos se aplicam a todos os usuários do sistema"
                    ]
                },
                {
                    subtitle: "Modificações",
                    items: [
                        "A FATEC reserva-se o direito de modificar estes termos a qualquer momento",
                        "Alterações serão comunicadas através do sistema ou por email",
                        "O uso continuado após modificações constitui aceitação dos novos termos",
                        "Versão atual sempre disponível em /termos-uso"
                    ]
                }
            ]
        },
        {
            title: "2. Descrição do Serviço",
            icon: Database,
            content: [
                {
                    subtitle: "Finalidade",
                    items: [
                        "Sistema para gerenciamento de estágios supervisionados e equivalências",
                        "Controle de documentos acadêmicos",
                        "Acompanhamento de progresso dos alunos",
                        "Geração de relatórios e estatísticas"
                    ]
                },
                {
                    subtitle: "Funcionalidades",
                    items: [
                        "Upload e gerenciamento de documentos",
                        "Sistema de aprovação por coordenadores",
                        "Notificações de status",
                        "Relatórios e dashboards"
                    ]
                }
            ]
        },
        {
            title: "3. Usuários e Perfis",
            icon: Users,
            content: [
                {
                    subtitle: "Tipos de Usuários",
                    items: [
                        "Alunos: Envio e acompanhamento de documentos",
                        "Coordenadores: Aprovação e supervisão de documentos",
                        "Administradores: Gestão completa do sistema"
                    ]
                },
                {
                    subtitle: "Responsabilidades",
                    items: [
                        "Manter dados atualizados e precisos",
                        "Usar o sistema apenas para fins acadêmicos",
                        "Respeitar as diretrizes da instituição",
                        "Comunicar problemas ou irregularidades"
                    ]
                }
            ]
        },
        {
            title: "4. Uso Adequado",
            icon: Shield,
            content: [
                {
                    subtitle: "Condutas Permitidas",
                    items: [
                        "Uso exclusivamente para fins acadêmicos",
                        "Envio de documentos legítimos e autênticos",
                        "Comunicação respeitosa com outros usuários",
                        "Seguimento das orientações dos coordenadores"
                    ]
                },
                {
                    subtitle: "Condutas Proibidas",
                    items: [
                        "Envio de documentos falsos ou adulterados",
                        "Tentativas de acesso não autorizado",
                        "Uso do sistema para atividades ilegais",
                        "Compartilhamento de credenciais de acesso",
                        "Interferência no funcionamento do sistema"
                    ]
                }
            ]
        },
        {
            title: "5. Propriedade Intelectual",
            icon: Lock,
            content: [
                {
                    subtitle: "Direitos da FATEC",
                    items: [
                        "Todos os direitos sobre o sistema são da FATEC",
                        "Software e código fonte são propriedade da instituição",
                        "Marca e identidade visual são protegidas",
                        "Documentação e manuais são de propriedade da FATEC"
                    ]
                },
                {
                    subtitle: "Uso de Conteúdo",
                    items: [
                        "Usuários não podem copiar ou distribuir o sistema",
                        "É proibida a engenharia reversa",
                        "Conteúdo gerado pelos usuários permanece de sua propriedade",
                        "FATEC pode usar dados agregados para melhorias"
                    ]
                }
            ]
        },
        {
            title: "6. Privacidade e Proteção de Dados",
            icon: Eye,
            content: [
                {
                    subtitle: "Coleta de Dados",
                    items: [
                        "Coletamos apenas dados necessários para o funcionamento",
                        "Dados são tratados conforme a LGPD",
                        "Não compartilhamos dados com terceiros sem autorização",
                        "Implementamos medidas de segurança adequadas"
                    ]
                },
                {
                    subtitle: "Direitos dos Usuários",
                    items: [
                        "Acesso aos seus dados pessoais",
                        "Correção de informações incorretas",
                        "Exclusão de dados desnecessários",
                        "Portabilidade dos dados"
                    ]
                }
            ]
        },
        {
            title: "7. Limitações e Isenções",
            icon: AlertTriangle,
            content: [
                {
                    subtitle: "Disponibilidade",
                    items: [
                        "Sistema disponível 24/7, mas pode ter interrupções",
                        "Manutenções programadas serão comunicadas",
                        "Não garantimos disponibilidade 100%",
                        "Backup de dados é realizado regularmente"
                    ]
                },
                {
                    subtitle: "Limitações de Responsabilidade",
                    items: [
                        "FATEC não se responsabiliza por perda de dados por uso inadequado",
                        "Usuários são responsáveis por manter backups",
                        "Não garantimos resultados específicos",
                        "Limitação de responsabilidade conforme legislação"
                    ]
                }
            ]
        },
        {
            title: "8. Suspensão e Encerramento",
            icon: XCircle,
            content: [
                {
                    subtitle: "Suspensão de Conta",
                    items: [
                        "Violação dos termos de uso",
                        "Atividades suspeitas ou maliciosas",
                        "Uso inadequado do sistema",
                        "Não cumprimento de obrigações acadêmicas"
                    ]
                },
                {
                    subtitle: "Processo de Suspensão",
                    items: [
                        "Notificação prévia quando possível",
                        "Explicação dos motivos da suspensão",
                        "Direito de defesa e recurso",
                        "Restauração após correção dos problemas"
                    ]
                }
            ]
        },
        {
            title: "9. Disposições Gerais",
            icon: Scale,
            content: [
                {
                    subtitle: "Legislação Aplicável",
                    items: [
                        "Leis brasileiras aplicáveis",
                        "Lei Geral de Proteção de Dados (LGPD)",
                        "Código de Defesa do Consumidor",
                        "Legislação educacional vigente"
                    ]
                },
                {
                    subtitle: "Foro",
                    items: [
                        "Disputas serão resolvidas em Franca/SP",
                        "Mediação como primeira tentativa",
                        "Arbitragem quando aplicável",
                        "Tribunais competentes de Franca/SP"
                    ]
                }
            ]
        }
    ]

    const prohibitedActivities = [
        "Envio de documentos falsos ou adulterados",
        "Tentativas de hacking ou acesso não autorizado",
        "Uso do sistema para atividades comerciais",
        "Compartilhamento de credenciais de acesso",
        "Interferência no funcionamento do sistema",
        "Uso de bots ou automação não autorizada",
        "Violação de direitos de propriedade intelectual",
        "Atividades que violem leis ou regulamentos"
    ]

    const userRights = [
        "Acesso aos seus dados pessoais",
        "Correção de informações incorretas",
        "Exclusão de dados desnecessários",
        "Portabilidade dos dados",
        "Revogação do consentimento",
        "Informação sobre uso dos dados",
        "Segurança e proteção dos dados",
        "Não discriminação"
    ]

    return (
        <div className="bg-gray-50 min-h-screen text-slate-700 font-sans">
            <Navbar />

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center w-20 h-20 bg-blue-100 rounded-2xl mx-auto mb-6">
                        <FileText className="w-10 h-10 text-blue-600" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            Termos de Uso
                        </span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-4">
                        Estes termos regem o uso do Sistema de Controle de Estágio da FATEC. 
                        Leia atentamente antes de utilizar o sistema.
                    </p>
                    <div className="flex items-center justify-center gap-4 text-slate-500">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5" />
                            <span>Vigência: {effectiveDate}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5" />
                            <span>Atualização: {lastUpdated}</span>
                        </div>
                    </div>
                </div>

                {/* Important Notice */}
                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 mb-12">
                    <div className="flex items-start">
                        <AlertTriangle className="w-6 h-6 text-blue-600 mr-3 mt-1" />
                        <div>
                            <h2 className="text-xl font-semibold text-slate-800 mb-3">Aviso Importante</h2>
                            <p className="text-slate-600 mb-4">
                                Estes termos de uso são um contrato legal entre você e a FATEC Franca. 
                                Ao utilizar o sistema, você concorda em cumprir todas as condições estabelecidas.
                            </p>
                            <p className="text-slate-600">
                                Recomendamos que você imprima ou salve uma cópia destes termos para referência futura.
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

                {/* Prohibited Activities */}
                <section className="bg-red-50 border border-red-200 rounded-2xl p-8 mt-12">
                    <div className="flex items-center mb-6">
                        <XCircle className="w-8 h-8 text-red-600 mr-3" />
                        <h2 className="text-2xl font-bold text-slate-900">Atividades Proibidas</h2>
                    </div>
                    <p className="text-slate-600 mb-6">
                        As seguintes atividades são expressamente proibidas e podem resultar na suspensão ou encerramento da conta:
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                        {prohibitedActivities.map((activity, index) => (
                            <div key={index} className="flex items-start">
                                <XCircle className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                                <span className="text-slate-600">{activity}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* User Rights */}
                <section className="bg-green-50 border border-green-200 rounded-2xl p-8 mt-8">
                    <div className="flex items-center mb-6">
                        <Shield className="w-8 h-8 text-green-600 mr-3" />
                        <h2 className="text-2xl font-bold text-slate-900">Seus Direitos</h2>
                    </div>
                    <p className="text-slate-600 mb-6">
                        Como usuário do sistema, você tem os seguintes direitos garantidos:
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                        {userRights.map((right, index) => (
                            <div key={index} className="flex items-start">
                                <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                <span className="text-slate-600">{right}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Contact Information */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 mt-12">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Dúvidas sobre os Termos?</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mx-auto mb-4">
                                <Mail className="w-8 h-8 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-800 mb-2">Suporte Legal</h3>
                            <p className="text-blue-600 font-medium mb-2">juridico@fatec.edu.br</p>
                            <p className="text-slate-600 text-sm">Para questões legais e contratuais</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-2xl mx-auto mb-4">
                                <Settings className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-800 mb-2">Suporte Técnico</h3>
                            <p className="text-green-600 font-medium mb-2">suporte@fatec.edu.br</p>
                            <p className="text-slate-600 text-sm">Para questões técnicas do sistema</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center w-16 h-16 bg-purple-100 rounded-2xl mx-auto mb-4">
                                <UserCheck className="w-8 h-8 text-purple-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-slate-800 mb-2">Coordenação</h3>
                            <p className="text-purple-600 font-medium mb-2">coordenacao@fatec.edu.br</p>
                            <p className="text-slate-600 text-sm">Para questões acadêmicas</p>
                        </div>
                    </div>
                </div>

                {/* Legal Notice */}
                <div className="bg-slate-100 rounded-xl p-6 mt-8">
                    <h3 className="text-lg font-semibold text-slate-800 mb-3">Aviso Legal</h3>
                    <p className="text-slate-600 text-sm">
                        Estes termos de uso constituem um acordo legal vinculativo. Em caso de conflito entre estes termos 
                        e outros documentos, estes termos prevalecerão. A FATEC reserva-se o direito de fazer cumprir 
                        estes termos através de todos os meios legais disponíveis.
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    )
}
