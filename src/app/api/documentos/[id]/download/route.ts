import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"
import { verifyToken } from "@/lib/auth"
import { getSignedDownloadUrl } from "@/lib/s3"

export const dynamic = "force-dynamic"

export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        // Buscar o documento
        const documento = await prisma.document.findUnique({
            where: { id: params.id }
        })

        if (!documento) {
            return NextResponse.json({ error: "Documento não encontrado" }, { status: 404 })
        }

        if (!documento.filePath) {
            return NextResponse.json({ error: "Arquivo não disponível" }, { status: 404 })
        }

        // Incrementar contador de downloads
        await prisma.document.update({
            where: { id: params.id },
            data: {
                downloads: {
                    increment: 1
                }
            }
        })

        // Generate signed URL for S3 download
        const signedUrl = await getSignedDownloadUrl(documento.filePath, 3600) // 1 hour expiry
        
        // Return the signed URL as JSON for the frontend to handle
        return NextResponse.json({ downloadUrl: signedUrl })
    } catch (error) {
        console.error("[DOWNLOAD][GET]", error)
        return NextResponse.json({ error: "Erro ao fazer download" }, { status: 500 })
    }
}