import prisma from "@/lib/prisma"
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic"

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, message } = body;

        if (!name || !email || !message) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const newMessage = await prisma.contactMessage.create({
            data: {
                name,
                email,
                message,
            },
        });

        return NextResponse.json(newMessage, { status: 201 });
    } catch (error) {
        console.error("Error creating contact message:", error);
        return NextResponse.json({ error: "An error occurred while creating the message." }, { status: 500 });
    }
}

export async function GET() {
    try {
        const messages = await prisma.contactMessage.findMany({
            orderBy: {
                createdAt: "desc",
            },
        });
        return NextResponse.json(messages);
    } catch (error) {
        console.error("Error fetching contact messages:", error);
        return NextResponse.json({ error: "An error occurred while fetching messages." }, { status: 500 });
    }
} 