import { requireAuth } from "@/lib/auth"
import prisma from "@/lib/prisma"
import { generateS3Key, uploadToS3 } from "@/lib/s3"
import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
    try {
        const getUser = requireAuth()
        const user = await getUser(request)
        if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })

        const isStaff = ["admin", "coordenador"].includes(user.role)
        const submissions = await prisma.studentSubmission.findMany({
            where: isStaff ? {} : { userId: user.id },
            include: { user: true, documentModel: true },
            orderBy: { createdAt: "desc" }
        })

        return NextResponse.json(submissions)
    } catch (error) {
        console.error("[SUBMISSIONS][GET]", error)
        return NextResponse.json({ error: "Erro ao listar envios" }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const getUser = requireAuth(["aluno", "admin", "coordenador"]) // aluno envia; staff pode enviar em nome
        const user = await getUser(request)
        if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })

        const formData = await request.formData()
        const documentModelId = formData.get("documentModelId") as string
        const notes = formData.get("notes") as string | null
        const file = formData.get("file") as File | null

        if (!documentModelId || !file) {
            return NextResponse.json({ error: "Campos obrigatórios: documentModelId, file" }, { status: 400 })
        }

        // Validar modelo de documento
        const model = await prisma.document.findUnique({ where: { id: documentModelId } })
        if (!model) return NextResponse.json({ error: "Modelo de documento inválido" }, { status: 400 })

        // Validar tipo e tamanho
        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
        if (!allowedTypes.includes(file.type)) {
            return NextResponse.json({ error: "Tipo de arquivo não permitido. Use PDF, DOC ou DOCX" }, { status: 400 })
        }
        const maxSize = 10 * 1024 * 1024
        if (file.size > maxSize) {
            return NextResponse.json({ error: "Arquivo muito grande. Tamanho máximo: 10MB" }, { status: 400 })
        }

        // Upload para S3
        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)
        const s3Key = generateS3Key(`submissions/${user.id}`, file.name)
        const uploadResult = await uploadToS3(buffer, s3Key, file.type)

        const created = await prisma.studentSubmission.create({
            data: {
                userId: user.id,
                documentModelId,
                fileName: file.name,
                filePath: uploadResult.key, // Store S3 key instead of local path
                fileSize: file.size,
                mimeType: file.type,
                status: "enviado",
                notes: notes || null,
            },
            include: { user: true, documentModel: true }
        })

        return NextResponse.json(created, { status: 201 })
    } catch (error) {
        console.error("[SUBMISSIONS][POST]", error)
        console.log("Erro ao enviar documento", error instanceof Error ? error.message : "Erro ao enviar documento")
        return NextResponse.json({ error: error instanceof Error ? error.message : "Erro ao enviar documento" }, { status: 500 })
    }
}


