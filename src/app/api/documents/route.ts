import { NextResponse } from "next/server"

export async function GET(request) {
    const { searchParams } = new URL(request.url)

    try {
        const response = await fetch(
            `${process.env.NORMATIVA_URL}/api/v1/documents?${searchParams.toString()}`,
            {
                cache: "no-store",
            }
        )

        const data = await response.json()

        if (!response.ok) {
            return NextResponse.json(
                { error: data.message || "Error al obtener documentos" },
                { status: response.status }
            )
        }

        return NextResponse.json(data)

    } catch (error) {
        console.error("Documents API:", error)

        return NextResponse.json(
            { error: "Error interno del servidor" },
            { status: 500 }
        )
    }
}