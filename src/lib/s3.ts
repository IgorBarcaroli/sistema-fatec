import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"

console.log("🔧 S3 Configuration:")
console.log("  - Region:", process.env.AWS_REGION || "sa-east-1")
console.log("  - Bucket:", process.env.AWS_BUCKET_NAME || "chamagarcom")
console.log("  - Has Access Key:", !!process.env.AWS_ACCESS_KEY_ID)
console.log("  - Has Secret Key:", !!process.env.AWS_SECRET_ACCESS_KEY)

const s3Client = new S3Client({
  region: process.env.AWS_REGION || "sa-east-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
  },
})

const BUCKET_NAME = process.env.AWS_BUCKET_NAME || "chamagarcom"

export interface UploadResult {
  key: string
  url: string
}

export async function uploadToS3(
  file: Buffer,
  key: string,
  contentType: string
): Promise<UploadResult> {
  try {
    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
      Body: file,
      ContentType: contentType,
    })

    await s3Client.send(command)
    
    const url = `https://${BUCKET_NAME}.s3.${process.env.AWS_REGION || "sa-east-1"}.amazonaws.com/${key}`
    
    console.log("✅ ARQUIVO UPLOADED COM SUCESSO!")
    console.log("🔗 URL Pública:", url)
    console.log("📁 S3 Key:", key)
    console.log("🪣 Bucket:", BUCKET_NAME)
    console.log("🌍 Região:", process.env.AWS_REGION || "sa-east-1")
    
    return {
      key,
      url,
    }
  } catch (error) {
    console.error("Erro ao fazer upload para S3:", error)
    throw new Error("Falha ao fazer upload do arquivo")
  }
}

export async function getSignedDownloadUrl(key: string, expiresIn: number = 3600): Promise<string> {
  try {
    console.log("S3 Config:", {
      region: process.env.AWS_REGION,
      bucket: BUCKET_NAME,
      hasAccessKey: !!process.env.AWS_ACCESS_KEY_ID,
      hasSecretKey: !!process.env.AWS_SECRET_ACCESS_KEY
    })
    console.log("Generating signed URL for key:", key)

    const command = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    })

    const signedUrl = await getSignedUrl(s3Client, command, { expiresIn })
    console.log("Generated signed URL:", signedUrl)
    console.log("🔗 ARQUIVO UPLOADED - URL:", signedUrl)
    console.log("📁 S3 Key:", key)
    console.log("🪣 Bucket:", BUCKET_NAME)
    return signedUrl
  } catch (error) {
    console.error("Erro ao gerar URL assinada:", error)
    console.error("S3 Error details:", {
      message: error instanceof Error ? error.message : "Unknown error",
      key,
      bucket: BUCKET_NAME
    })
    throw new Error("Falha ao gerar URL de download")
  }
}

export async function deleteFromS3(key: string): Promise<void> {
  try {
    const command = new DeleteObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key,
    })

    await s3Client.send(command)
  } catch (error) {
    console.error("Erro ao deletar arquivo do S3:", error)
    throw new Error("Falha ao deletar arquivo")
  }
}

export function generateS3Key(prefix: string, fileName: string): string {
  const timestamp = Date.now()
  const safeName = fileName.replace(/[^a-zA-Z0-9.-]/g, '_')
  return `${prefix}/${timestamp}-${safeName}`
}
