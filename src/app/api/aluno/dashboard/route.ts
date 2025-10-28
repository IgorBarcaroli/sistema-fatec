import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"
import { verifyToken } from "@/lib/auth"

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
    try {
        // Verificar autenticação
        const authHeader = request.headers.get("authorization")
        const token = authHeader?.replace("Bearer ", "")
        
        if (!token) {
            return NextResponse.json({ error: "Token não fornecido" }, { status: 401 })
        }

        const user = await verifyToken(token)
        
        if (!user) {
            return NextResponse.json({ error: "Token inválido" }, { status: 401 })
        }

        // Verificar se é aluno
        if (user.role !== "aluno") {
            return NextResponse.json({ error: "Acesso negado" }, { status: 403 })
        }

        // Buscar dados do aluno
        const aluno = await prisma.user.findUnique({
            where: { id: user.id },
            include: {
                role: true,
                StudentSubmission: {
                    include: {
                        documentModel: true
                    },
                    orderBy: {
                        createdAt: "desc"
                    }
                }
            }
        })

        if (!aluno) {
            return NextResponse.json({ error: "Aluno não encontrado" }, { status: 404 })
        }

        // Calcular estatísticas dos documentos
        const totalDocumentos = aluno.StudentSubmission.length
        const documentosEnviados = aluno.StudentSubmission.filter(sub => sub.status === "enviado").length
        const documentosEmAnalise = aluno.StudentSubmission.filter(sub => sub.status === "em-analise").length
        const documentosAprovados = aluno.StudentSubmission.filter(sub => sub.status === "aprovado").length
        const documentosReprovados = aluno.StudentSubmission.filter(sub => sub.status === "reprovado").length

        // Buscar modelos de documentos disponíveis
        const modelosDisponiveis = await prisma.document.findMany({
            where: {
                status: "ativo"
            },
            select: {
                id: true,
                name: true,
                description: true,
                type: true,
                version: true,
                downloads: true
            },
            orderBy: {
                name: "asc"
            }
        })

        // Calcular progresso baseado nos documentos aprovados
        const progressoDocumentos = modelosDisponiveis.length > 0 
            ? Math.round((documentosAprovados / modelosDisponiveis.length) * 100)
            : 0

        // Atividades recentes (últimas 5 submissões)
        const atividadesRecentes = aluno.StudentSubmission.slice(0, 5).map(submission => ({
            id: submission.id,
            document: submission.documentModel.name,
            status: submission.status,
            date: submission.createdAt.toLocaleDateString("pt-BR"),
            type: submission.status === "aprovado" ? "success" : 
                  submission.status === "reprovado" ? "error" :
                  submission.status === "em-analise" ? "pending" : "neutral"
        }))

        // Preparar dados do dashboard
        const dashboardData = {
            aluno: {
                id: aluno.id,
                name: aluno.name,
                email: aluno.email,
                ra: aluno.ra,
                course: aluno.course,
                status: aluno.status,
                lastLogin: aluno.lastLogin,
                createdAt: aluno.createdAt
            },
            estatisticas: {
                totalDocumentos,
                documentosEnviados,
                documentosEmAnalise,
                documentosAprovados,
                documentosReprovados,
                progressoDocumentos
            },
            atividadesRecentes,
            modelosDisponiveis: modelosDisponiveis.slice(0, 3), // Apenas os 3 primeiros para o dashboard
            totalModelos: modelosDisponiveis.length
        }

        return NextResponse.json(dashboardData)
    } catch (error) {
        console.error("[ALUNO_DASHBOARD][GET]", error)
        return NextResponse.json({ error: "Erro ao carregar dashboard" }, { status: 500 })
    }
}
