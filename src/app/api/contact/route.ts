import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const data = await request.json()
  if (!data?.name || !data?.email || !data?.message) {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 })
  }
  return NextResponse.json({ ok: true }, { status: 200 })
}
