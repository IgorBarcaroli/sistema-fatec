import jwt from "jsonwebtoken"
import prisma from "./prisma"

export interface AuthUser {
    id: string
    email: string
    role: string
    name: string
    course?: string | null
}

export async function verifyToken(token: string): Promise<AuthUser | null> {
    try {
        const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret-key"
        const decoded = jwt.verify(token, JWT_SECRET) as any

        // Verificar se o usuário ainda existe e está ativo
        const user = await prisma.user.findUnique({
            where: { id: decoded.userId },
            include: { role: true },
        })

        if (!user || user.status !== "ativo") {
            return null
        }

        // Se o usuário tem role no banco, usar o role do banco
        let roleSlug = ""
        if (user.role?.name) {
            const roleName = user.role.name.toLowerCase()
            roleSlug = roleName.includes("administrador") ? "admin"
                : roleName.includes("coordenador") ? "coordenador"
                : roleName.includes("supervisor") ? "supervisor"
                : roleName.includes("aluno") ? "aluno"
                : ""
        } else {
            // Fallback para o role do token
            roleSlug = decoded.role || ""
        }

        return {
            id: user.id,
            email: user.email,
            role: roleSlug,
            name: user.name,
            course: user.course ?? null
        }
    } catch (error) {
        return null
    }
}

export function generateToken(user: AuthUser): string {
    const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret-key"
    return jwt.sign(
        { 
            userId: user.id, 
            email: user.email, 
            role: user.role 
        },
        JWT_SECRET,
        { expiresIn: "24h" }
    )
}

export function extractTokenFromHeader(authHeader: string | null): string | null {
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return null
    }
    return authHeader.substring(7)
}

export function requireAuth(roles?: string[]) {
    return async (request: Request): Promise<AuthUser | null> => {
        const authHeader = request.headers.get("authorization")
        const token = extractTokenFromHeader(authHeader)
        
        if (!token) {
            return null
        }

        const user = await verifyToken(token)
        if (!user) {
            return null
        }

        // Verificar se o usuário tem um dos roles necessários
        if (roles && !roles.includes(user.role)) {
            return null
        }

        return user
    }
}
