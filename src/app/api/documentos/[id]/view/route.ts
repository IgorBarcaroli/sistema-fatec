import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"
import { getSignedDownloadUrl } from "@/lib/s3"

export const dynamic = "force-dynamic"

export async function GET(_req: Request, { params }: { params: { id: string } }) {
    try {
        const doc = await prisma.document.findUnique({ where: { id: params.id } })
        if (!doc) {
            return NextResponse.json({ error: "Documento não encontrado" }, { status: 404 })
        }

        if (!doc.filePath) {
            return NextResponse.json({ error: "Arquivo não encontrado" }, { status: 404 })
        }

        // Generate signed URL for S3 view
        const signedUrl = await getSignedDownloadUrl(doc.filePath, 3600) // 1 hour expiry
        
        // Return the signed URL as JSON for the frontend to handle
        return NextResponse.json({ viewUrl: signedUrl })
    } catch (error) {
        console.error("[DOCUMENTOS_VIEW][GET]", error)
        return NextResponse.json({ error: "Erro ao visualizar documento" }, { status: 500 })
    }
}

