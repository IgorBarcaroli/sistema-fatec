import prisma from "@/lib/prisma"
import { generateS3Key, uploadToS3 } from "@/lib/s3"
import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET() {
    try {
        const documentos = await prisma.document.findMany({
            orderBy: { createdAt: "desc" }
        })
        return NextResponse.json(documentos)
    } catch (error) {
        console.error("[DOCUMENTOS][GET]", error)
        return NextResponse.json({ error: "Erro ao listar documentos" }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const formData = await request.formData()
        
        // Extrair dados do formulário
        const name = formData.get("name") as string
        const description = formData.get("description") as string
        const type = formData.get("type") as string
        const version = formData.get("version") as string || "v1.0"
        const courseId = formData.get("courseId") as string | null
        const courseName = formData.get("course") as string | null
        const file = formData.get("file") as File | null

        // Validações
        if (!name || !type) {
            return NextResponse.json({ error: "Campos obrigatórios: name, type" }, { status: 400 })
        }

        if (!file) {
            return NextResponse.json({ error: "Arquivo é obrigatório" }, { status: 400 })
        }

        // Validar tipo de arquivo
        const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
        if (!allowedTypes.includes(file.type)) {
            return NextResponse.json({ error: "Tipo de arquivo não permitido. Use PDF, DOC ou DOCX" }, { status: 400 })
        }

        // Validar tamanho do arquivo (max 10MB)
        const maxSize = 10 * 1024 * 1024 // 10MB
        if (file.size > maxSize) {
            return NextResponse.json({ error: "Arquivo muito grande. Tamanho máximo: 10MB" }, { status: 400 })
        }

        // Upload para S3
        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)
        const s3Key = generateS3Key("documents", file.name)
        const uploadResult = await uploadToS3(buffer, s3Key, file.type)

        // Salvar no banco de dados
        const created = await prisma.document.create({
            data: {
                name,
                description: description || null,
                type,
                version,
                fileName: file.name,
                filePath: uploadResult.key, // Store S3 key instead of local path
                fileSize: file.size,
                mimeType: file.type,
                status: "ativo",
                studentName: "",
                course: courseName || "",
                ra: ""
            }
        })

        return NextResponse.json(created, { status: 201 })
    } catch (error) {
        console.error("[DOCUMENTOS][POST]", error)
        return NextResponse.json({ error: "Erro ao criar documento" }, { status: 500 })
    }
}



