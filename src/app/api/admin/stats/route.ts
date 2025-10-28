import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
    try {
        // Contadores principais
        const [usersActive, totalSubmissions, enviados, emAnalise, aprovados, reprovados, totalModels] = await Promise.all([
            prisma.user.count({ where: { status: "ativo" } }),
            prisma.studentSubmission.count(),
            prisma.studentSubmission.count({ where: { status: "enviado" } }),
            prisma.studentSubmission.count({ where: { status: "em-analise" } }),
            prisma.studentSubmission.count({ where: { status: "aprovado" } }),
            prisma.studentSubmission.count({ where: { status: "reprovado" } }),
            prisma.document.count(),
        ])

        const approvalRate = totalSubmissions > 0 ? Number(((aprovados / totalSubmissions) * 100).toFixed(1)) : 0

        // Recentes
        const recent = await prisma.studentSubmission.findMany({
            take: 5,
            orderBy: { createdAt: "desc" },
            include: { user: true, documentModel: true }
        })

        const recentMapped = recent.map((s) => ({
            id: s.id,
            name: s.documentModel?.name || s.fileName,
            student: s.user?.name || "",
            course: s.user?.course || "",
            ra: s.user?.ra || "",
            status: s.status,
            date: s.createdAt,
        }))

        return NextResponse.json({
            totals: {
                totalModels,
                totalSubmissions,
                usersActive,
                approvalRate,
            },
            statusCounts: {
                enviado: enviados,
                emAnalise,
                aprovado: aprovados,
                reprovado: reprovados,
            },
            recent: recentMapped,
        })
    } catch (error) {
        console.error("[ADMIN_STATS][GET]", error)
        return NextResponse.json({ error: "Erro ao obter estatísticas" }, { status: 500 })
    }
}


