import { verifyToken } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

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

        console.log("User role:", user.role, "User course:", user.course)

        // Buscar modelos de documentos ativos
        const whereClause: any = {
            status: "ativo"
        }

        // Se não for admin ou coordenador, filtrar por curso
        if (user.role !== "admin" && user.role !== "coordenador") {
            // Lógica simplificada: mostrar documentos do curso do usuário OU documentos sem curso específico
            whereClause.OR = [
                { course: user.course || "" },
                { course: "" }, // Documentos sem curso específico
                { courseId: null }, // Documentos sem courseId específico
                { courseId: undefined } // Documentos sem courseId específico
            ]
        } else {
            // Admin e coordenador veem todos os documentos
            console.log("Admin/Coordenador - showing all documents")
        }

        console.log("Where clause:", JSON.stringify(whereClause, null, 2))

        const modelos = await prisma.document.findMany({
            where: whereClause,
            select: {
                id: true,
                name: true,
                description: true,
                type: true,
                version: true,
                downloads: true,
                fileName: true,
                filePath: true,
                fileSize: true,
                mimeType: true,
                createdAt: true,
                updatedAt: true,
                course: true,
                courseId: true
            },
            orderBy: [
                { name: "asc" }
            ]
        })

        console.log("Found modelos:", modelos.length)
        console.log("Modelos:", modelos.map(m => ({ name: m.name, course: m.course, courseId: m.courseId })))

        // Separar modelos obrigatórios e opcionais
        const modelosObrigatorios = modelos.filter(modelo => 
            modelo.name.toLowerCase().includes("termo de compromisso") ||
            modelo.name.toLowerCase().includes("plano de atividades") ||
            modelo.name.toLowerCase().includes("relatório final")
        )

        const modelosOpcionais = modelos.filter(modelo => 
            !modelo.name.toLowerCase().includes("termo de compromisso") &&
            !modelo.name.toLowerCase().includes("plano de atividades") &&
            !modelo.name.toLowerCase().includes("relatório final")
        )

        return NextResponse.json({
            modelos: modelos,
            modelosObrigatorios: modelosObrigatorios,
            modelosOpcionais: modelosOpcionais,
            total: modelos.length
        })
    } catch (error) {
        console.error("[MODELOS][GET]", error)
        return NextResponse.json({ error: "Erro ao carregar modelos" }, { status: 500 })
    }
}

