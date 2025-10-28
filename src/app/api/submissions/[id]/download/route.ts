import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"
import { getSignedDownloadUrl } from "@/lib/s3"

export const dynamic = "force-dynamic"

export async function GET(request: Request, { params }: { params: { id: string } }) {
    try {
        const getUser = requireAuth()
        const user = await getUser(request)
        if (!user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })

        const sub = await prisma.studentSubmission.findUnique({ where: { id: params.id } })
        if (!sub) return NextResponse.json({ error: "Envio não encontrado" }, { status: 404 })

        const isStaff = ["admin", "coordenador"].includes(user.role)
        if (!isStaff && sub.userId !== user.id) return NextResponse.json({ error: "Acesso negado" }, { status: 403 })

        if (!sub.filePath) return NextResponse.json({ error: "Arquivo não disponível" }, { status: 404 })

        // Generate signed URL for S3 download
        const signedUrl = await getSignedDownloadUrl(sub.filePath, 3600) // 1 hour expiry
        
        // Return the signed URL as JSON for the frontend to handle
        return NextResponse.json({ downloadUrl: signedUrl })
    } catch (error) {
        console.error("[SUBMISSIONS_DOWNLOAD][GET]", error)
        return NextResponse.json({ error: "Erro ao baixar arquivo" }, { status: 500 })
    }
}


