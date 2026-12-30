import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import type { Cake } from "@/lib/types";
import { saveCakes } from "@/lib/cakes";

const DATA_PATH = path.join(process.cwd(), "data", "cakes.json");

function readAllCakes(): Cake[] {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

function isAuthed(request: NextRequest) {
  const token = request.headers.get("x-admin-token");
  return token === process.env.ADMIN_PASSWORD;
}

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  if (!isAuthed(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const cakes = readAllCakes();
  const index = cakes.findIndex((c) => c.id === id);

  if (index === -1) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  cakes[index] = { ...cakes[index], ...body, id };
  saveCakes(cakes);

  return NextResponse.json(cakes[index]);
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  if (!isAuthed(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const cakes = readAllCakes();
  const filtered = cakes.filter((c) => c.id !== id);

  if (filtered.length === cakes.length) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  saveCakes(filtered);
  return NextResponse.json({ success: true });
}
