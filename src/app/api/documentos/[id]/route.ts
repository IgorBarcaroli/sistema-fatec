import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"
import { uploadToS3, generateS3Key, deleteFromS3 } from "@/lib/s3"

export const dynamic = "force-dynamic"

export async function GET(_req: Request, { params }: { params: { id: string } }) {
    try {
        const doc = await prisma.document.findUnique({ where: { id: params.id } })
        if (!doc) return NextResponse.json({ error: "Documento não encontrado" }, { status: 404 })
        return NextResponse.json(doc)
    } catch (error) {
        console.error("[DOCUMENTOS_ID][GET]", error)
        return NextResponse.json({ error: "Erro ao buscar documento" }, { status: 500 })
    }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
    try {
        const formData = await request.formData()
        
        // Buscar documento atual
        const currentDoc = await prisma.document.findUnique({ where: { id: params.id } })
        if (!currentDoc) {
            return NextResponse.json({ error: "Documento não encontrado" }, { status: 404 })
        }

        // Extrair dados do formulário
        const name = formData.get("name") as string
        const description = formData.get("description") as string
        const type = formData.get("type") as string
        const version = formData.get("version") as string
        const file = formData.get("file") as File | null
        const courseId = formData.get("courseId") as string | null
        const courseName = formData.get("course") as string | null

        // Preparar dados para atualização
        const updateData: any = {}
        
        if (name) updateData.name = name
        if (description !== undefined) updateData.description = description || null
        if (type) updateData.type = type
        if (version) updateData.version = version
        if (courseName !== undefined && courseName !== null) updateData.course = courseName
        if (courseId !== undefined && courseId !== null && courseId !== "") updateData.courseId = courseId

        // Se um novo arquivo foi enviado
        if (file && file.size > 0) {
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

            // Remover arquivo antigo do S3 se existir
            if (currentDoc.filePath) {
                try {
                    await deleteFromS3(currentDoc.filePath)
                } catch (error) {
                    console.log("Arquivo antigo não encontrado no S3 ou já removido")
                }
            }

            // Upload novo arquivo para S3
            const bytes = await file.arrayBuffer()
            const buffer = Buffer.from(bytes)
            const s3Key = generateS3Key("documents", file.name)
            const uploadResult = await uploadToS3(buffer, s3Key, file.type)

            // Atualizar dados do arquivo
            updateData.fileName = file.name
            updateData.filePath = uploadResult.key // Store S3 key instead of local path
            updateData.fileSize = file.size
            updateData.mimeType = file.type
        }

        // Atualizar no banco de dados
        const updated = await prisma.document.update({
            where: { id: params.id },
            data: updateData
        })

        return NextResponse.json(updated)
    } catch (error) {
        console.error("[DOCUMENTOS_ID][PATCH]", error)
        return NextResponse.json({ error: `Erro ao atualizar documento: ${error instanceof Error ? error.message : 'Erro desconhecido'}` }, { status: 500 })
    }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
    try {
        // Buscar documento para remover arquivo
        const doc = await prisma.document.findUnique({ where: { id: params.id } })
        
        if (doc && doc.filePath) {
            // Remover arquivo do S3
            try {
                await deleteFromS3(doc.filePath)
            } catch (error) {
                console.log("Arquivo não encontrado no S3 ou já removido")
            }
        }

        // Remover do banco de dados
        await prisma.document.delete({ where: { id: params.id } })
        return NextResponse.json({ ok: true })
    } catch (error) {
        console.error("[DOCUMENTOS_ID][DELETE]", error)
        return NextResponse.json({ error: "Erro ao remover documento" }, { status: 500 })
    }
}



