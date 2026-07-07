import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/options";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const { reportId } = await request.json();
  const session = await getServerSession(authOptions);

  if (!session?.user?.id || !reportId) {
    return NextResponse.json({ error: "Authentication and reportId are required." }, { status: 400 });
  }

  try {
    await prisma.favorite.upsert({
      where: {
        userId_reportId: {
          userId: session.user.id,
          reportId
        }
      },
      update: {},
      create: {
        userId: session.user.id,
        reportId
      }
    });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to save favorite." }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const { reportId } = await request.json();
  const session = await getServerSession(authOptions);

  if (!session?.user?.id || !reportId) {
    return NextResponse.json({ error: "Authentication and reportId are required." }, { status: 400 });
  }

  await prisma.favorite.deleteMany({
    where: {
      userId: session.user.id,
      reportId
    }
  });

  return NextResponse.json({ ok: true });
}
