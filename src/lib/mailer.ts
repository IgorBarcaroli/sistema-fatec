import nodemailer from 'nodemailer'

export const transporter = nodemailer.createTransport({
    host: 'smtp.zoho.com',
    port: 465,
    secure: true,
    auth: {
        user: process.env.EMAIL_FROM,
        pass: process.env.EMAIL_PASS
    }
})

export interface EmailOptions {
    to: string
    subject: string
    html: string
    text?: string
}

export async function sendEmail({ to, subject, html, text }: EmailOptions) {
    try {
        const info = await transporter.sendMail({
            from: `"Sistema de Estágio FATEC" <${process.env.EMAIL_FROM}>`,
            to,
            subject,
            html,
            text: text || html.replace(/<[^>]*>/g, '') // Remove HTML tags for text version
        })

        console.log('Email enviado:', info.messageId)
        return { success: true, messageId: info.messageId }
    } catch (error) {
        console.error('Erro ao enviar email:', error)
        return { success: false, error: error instanceof Error ? error.message : 'Erro desconhecido' }
    }
}

export function generateResetPasswordEmail(name: string, resetLink: string) {
    return {
        subject: '🔐 Redefinição de Senha - Sistema de Estágio FATEC',
        html: `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Redefinição de Senha</title>
            <style>
                body {
                    font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
                    background-color: #f4f6f8;
                    margin: 0;
                    padding: 0;
                    color: #333;
                }
                .container {
                    max-width: 600px;
                    margin: 40px auto;
                    background: #ffffff;
                    border-radius: 12px;
                    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
                    overflow: hidden;
                }
                .header {
                    background: linear-gradient(135deg, #2563eb, #1e3a8a);
                    color: #ffffff;
                    text-align: center;
                    padding: 40px 20px;
                }
                .header h1 {
                    margin: 0;
                    font-size: 26px;
                    font-weight: 700;
                    color: #ffffff;
                }
                .header p {
                    margin: 5px 0 0;
                    font-size: 16px;
                    color: #ffffff; /* <- texto branco */
                    opacity: 0.95;
                }
                .content {
                    padding: 35px 40px;
                }
                h2 {
                    color: #111827;
                    font-size: 20px;
                    margin-bottom: 10px;
                }
                p {
                    line-height: 1.6;
                    margin: 10px 0;
                    color: #374151;
                }
                .button {
                    display: inline-block;
                    background: #2563eb;
                    color: #ffffff !important; /* <- texto branco */
                    text-decoration: none;
                    font-weight: 600;
                    padding: 14px 35px;
                    border-radius: 8px;
                    margin: 25px 0;
                    transition: background 0.3s;
                }
                .button:hover {
                    background: #1e40af;
                }
                .warning {
                    background: #fff7ed;
                    border: 1px solid #fbbf24;
                    border-radius: 8px;
                    padding: 16px;
                    margin-top: 25px;
                }
                .warning strong {
                    display: block;
                    margin-bottom: 8px;
                }
                .code-block {
                    word-break: break-all;
                    background: #f3f4f6;
                    padding: 12px;
                    border-radius: 6px;
                    font-family: monospace;
                    font-size: 14px;
                    margin-top: 15px;
                    color: #1e293b;
                }
                .footer {
                    text-align: center;
                    padding: 25px;
                    font-size: 13px;
                    color: #6b7280;
                    background: #f9fafb;
                    border-top: 1px solid #e5e7eb;
                }
                @media (max-width: 600px) {
                    .content {
                        padding: 25px 20px;
                    }
                    .button {
                        width: 100%;
                        text-align: center;
                    }
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>Redefinição de Senha</h1>
                    <p>Sistema de Controle de Estágio - FATEC</p>
                </div>
                <div class="content">
                    <h2>Olá, ${name} 👋</h2>
                    <p>Recebemos uma solicitação para redefinir sua senha no <strong>Sistema de Controle de Estágio da FATEC</strong>.</p>
                    <p>Para continuar, clique no botão abaixo:</p>

                    <a href="${resetLink}" class="button">Redefinir Minha Senha</a>

                    <div class="warning">
                        <strong>⚠️ Atenção:</strong>
                        <ul style="margin: 0; padding-left: 18px;">
                            <li>O link é válido por apenas <strong>1 hora</strong>.</li>
                            <li>Se você não solicitou a redefinição, ignore este e-mail.</li>
                            <li>Não compartilhe este link com ninguém.</li>
                        </ul>
                    </div>

                    <p>Se o botão acima não funcionar, copie e cole o link abaixo no seu navegador:</p>
                    <div class="code-block">${resetLink}</div>
                </div>

                <div class="footer">
                    <p>Este é um e-mail automático, por favor não responda.</p>
                    <p>© ${new Date().getFullYear()} FATEC - Faculdade de Tecnologia. Todos os direitos reservados.</p>
                </div>
            </div>
        </body>
        </html>
        `
    }
}
