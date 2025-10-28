// CommonJS seed script for Prisma (MongoDB)
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
    console.log("Seeding database (JS)...");

    // Limpeza básica (idempotente)
    await prisma.course.deleteMany({}).catch(() => {})

    await prisma.course.createMany({
        data: [
            {
                name: "Análise e Desenvolvimento de Sistemas",
                code: "ADS",
                duration: "6 semestres",
                students: 45,
                coordinator: "Prof. Leonardo Raiz",
                status: "ativo",
            },
            {
                name: "Desenvolvimento de Software Multiplataforma",
                code: "DSM",
                duration: "6 semestres",
                students: 38,
                coordinator: "Prof. Cláudio",
                status: "ativo",
            },
            {
                name: "Gestão da Produção Industrial",
                code: "GPI",
                duration: "6 semestres",
                students: 32,
                coordinator: "Prof. Ana Oliveira",
                status: "ativo",
            },
            {
                name: "Gestão de Recursos Humanos",
                code: "GRH",
                duration: "6 semestres",
                students: 28,
                coordinator: "Prof. Roberto Silva",
                status: "ativo",
            },
            {
                name: "Gestão de Negócios (EAD)",
                code: "GN",
                duration: "6 semestres",
                students: 15,
                coordinator: "Prof. João Pereira",
                status: "ativo",
            },
        ],
    })

    // Seed Permissions
    await prisma.permission.deleteMany({}).catch(() => {})
    
    await prisma.permission.createMany({
        data: [
            {
                name: "Visualizar Documentos",
                description: "Permite visualizar documentos de estágio",
                category: "Documentos",
                roles: ["admin", "coordenador", "aluno", "supervisor"],
                status: "ativo"
            },
            {
                name: "Criar Documentos",
                description: "Permite criar novos documentos de estágio",
                category: "Documentos",
                roles: ["admin", "coordenador", "aluno"],
                status: "ativo"
            },
            {
                name: "Aprovar Documentos",
                description: "Permite aprovar documentos de estágio",
                category: "Documentos",
                roles: ["admin", "coordenador"],
                status: "ativo"
            },
            {
                name: "Gerenciar Usuários",
                description: "Permite criar, editar e excluir usuários",
                category: "Usuários",
                roles: ["admin"],
                status: "ativo"
            },
            {
                name: "Visualizar Relatórios",
                description: "Permite visualizar relatórios do sistema",
                category: "Relatórios",
                roles: ["admin", "coordenador"],
                status: "ativo"
            },
            {
                name: "Gerenciar Cursos",
                description: "Permite gerenciar cursos da FATEC",
                category: "Cursos",
                roles: ["admin"],
                status: "ativo"
            },
            {
                name: "Avaliar Estágios",
                description: "Permite avaliar estágios e fornecer feedback",
                category: "Estágios",
                roles: ["admin", "coordenador", "supervisor"],
                status: "ativo"
            },
            {
                name: "Configurar Sistema",
                description: "Permite alterar configurações do sistema",
                category: "Sistema",
                roles: ["admin"],
                status: "ativo"
            }
        ]
    })

    // Seed Roles
    await prisma.role.deleteMany({}).catch(() => {})
    
    await prisma.role.createMany({
        data: [
            {
                name: "Administrador",
                description: "Acesso total ao sistema, pode gerenciar usuários, documentos e configurações",
                permissions: ["read", "write", "delete", "admin"],
                users: 2,
                status: "ativo"
            },
            {
                name: "Coordenador",
                description: "Pode gerenciar documentos, aprovar estágios e visualizar relatórios",
                permissions: ["read", "write", "approve"],
                users: 5,
                status: "ativo"
            },
            {
                name: "Aluno",
                description: "Pode visualizar e enviar seus próprios documentos de estágio",
                permissions: ["read", "write"],
                users: 340,
                status: "ativo"
            },
            {
                name: "Supervisor",
                description: "Pode avaliar estágios e fornecer feedback aos alunos",
                permissions: ["read", "evaluate"],
                users: 15,
                status: "ativo"
            }
        ]
    })

    // Seed Users
    await prisma.user.deleteMany({}).catch(() => {})
    
    const bcrypt = require('bcryptjs')
    
    // Buscar roles para vincular aos usuários
    const adminRole = await prisma.role.findFirst({ where: { name: "Administrador" } })
    const coordRole = await prisma.role.findFirst({ where: { name: "Coordenador" } })
    const alunoRole = await prisma.role.findFirst({ where: { name: "Aluno" } })
    const supervisorRole = await prisma.role.findFirst({ where: { name: "Supervisor" } })
    
    await prisma.user.createMany({
        data: [
            {
                name: "Admin Sistema",
                email: "admin@fatec.sp.gov.br",
                password: await bcrypt.hash("admin123", 12),
                roleId: adminRole.id,
                status: "ativo",
                emailVerified: true
            },
            {
                name: "Prof. Carlos Lima",
                email: "carlos.lima@fatec.sp.gov.br",
                password: await bcrypt.hash("coordenador123", 12),
                roleId: coordRole.id,
                status: "ativo",
                emailVerified: true
            },
            {
                name: "João Silva",
                email: "joao.silva@fatec.sp.gov.br",
                password: await bcrypt.hash("aluno123", 12),
                ra: "123456",
                course: "ADS",
                role: "aluno",
                status: "ativo",
                emailVerified: true
            },
            {
                name: "Maria Santos",
                email: "maria.santos@fatec.sp.gov.br",
                password: await bcrypt.hash("aluno123", 12),
                ra: "123457",
                course: "GTI",
                role: "aluno",
                status: "ativo",
                emailVerified: true
            },
            {
                name: "Ana Oliveira",
                email: "ana.oliveira@fatec.sp.gov.br",
                password: await bcrypt.hash("aluno123", 12),
                ra: "123458",
                course: "Jogos",
                role: "aluno",
                status: "inativo",
                emailVerified: false
            },
            {
                name: "Roberto Supervisor",
                email: "roberto.supervisor@fatec.sp.gov.br",
                password: await bcrypt.hash("supervisor123", 12),
                role: "supervisor",
                status: "ativo",
                emailVerified: true
            }
        ]
    })

    // Seed Documents (Modelos)
    await prisma.document.deleteMany({}).catch(() => {})
    
    await prisma.document.createMany({
        data: [
            {
                name: "Termo de Compromisso de Estágio",
                description: "Documento oficial para formalização do estágio supervisionado",
                type: "supervisionado",
                version: "v2.1",
                fileName: "termo_compromisso_estagio.pdf",
                filePath: "/uploads/documents/termo_compromisso_estagio.pdf",
                fileSize: 245760,
                mimeType: "application/pdf",
                downloads: 156,
                status: "ativo",
                studentName: "MODELO",
                course: "MODELO",
                ra: "MODELO"
            },
            {
                name: "Plano de Atividades",
                description: "Planejamento das atividades a serem desenvolvidas durante o estágio",
                type: "supervisionado",
                version: "v1.8",
                fileName: "plano_atividades.docx",
                filePath: "/uploads/documents/plano_atividades.docx",
                fileSize: 189440,
                mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                downloads: 89,
                status: "ativo",
                studentName: "MODELO",
                course: "MODELO",
                ra: "MODELO"
            },
            {
                name: "Relatório Final de Estágio",
                description: "Relatório final com avaliação das atividades desenvolvidas",
                type: "supervisionado",
                version: "v3.0",
                fileName: "relatorio_final_estagio.docx",
                filePath: "/uploads/documents/relatorio_final_estagio.docx",
                fileSize: 312320,
                mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
                downloads: 203,
                status: "ativo",
                studentName: "MODELO",
                course: "MODELO",
                ra: "MODELO"
            },
            {
                name: "Termo de Equivalência",
                description: "Documento para formalização de equivalência de estágio",
                type: "equivalencia",
                version: "v1.5",
                fileName: "termo_equivalencia.pdf",
                filePath: "/uploads/documents/termo_equivalencia.pdf",
                fileSize: 198656,
                mimeType: "application/pdf",
                downloads: 67,
                status: "ativo",
                studentName: "MODELO",
                course: "MODELO",
                ra: "MODELO"
            },
            {
                name: "Avaliação do Supervisor",
                description: "Formulário de avaliação do supervisor de estágio",
                type: "supervisionado",
                version: "v2.0",
                fileName: "avaliacao_supervisor.pdf",
                filePath: "/uploads/documents/avaliacao_supervisor.pdf",
                fileSize: 167936,
                mimeType: "application/pdf",
                downloads: 134,
                status: "ativo",
                studentName: "MODELO",
                course: "MODELO",
                ra: "MODELO"
            }
        ]
    })

    console.log("Seed concluído (JS).")
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })

    