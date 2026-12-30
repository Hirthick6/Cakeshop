import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import type { Cake } from "@/lib/types";
import { getAllCakes, getNextId, saveCakes } from "@/lib/cakes";

const DATA_PATH = path.join(process.cwd(), "data", "cakes.json");

function readAllCakes(): Cake[] {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

function isAuthed(request: NextRequest) {
  const token = request.headers.get("x-admin-token");
  return token === process.env.ADMIN_PASSWORD;
}

export async function GET() {
  const cakes = getAllCakes();
  return NextResponse.json(cakes);
}

export async function POST(request: NextRequest) {
  if (!isAuthed(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const cakes = readAllCakes();

  const slug =
    body.slug ||
    body.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const newCake: Cake = {
    id: getNextId(cakes),
    name: body.name,
    slug,
    occasion: body.occasion || "Birthday",
    design: body.design || "Round Cakes",
    flavour: body.flavour || "Vanilla",
    flavours: body.flavours || [body.flavour || "Vanilla"],
    shape: body.shape || "Round",
    description: body.description || "",
    price: body.price || "",
    image_url: body.image_url || "",
    gallery_images: body.gallery_images || (body.image_url ? [body.image_url] : []),
    featured: body.featured ?? false,
    available: body.available ?? true,
    sizes: body.sizes || ['8"', '10"', '12"'],
    allergens: body.allergens || [],
    seo_title: body.seo_title || `${body.name} | Mariyam Joanna Cake Studio`,
    seo_description: body.seo_description || (body.description || "").slice(0, 155),
  };

  cakes.push(newCake);
  saveCakes(cakes);

  return NextResponse.json(newCake, { status: 201 });
}
