import { NextResponse } from "next/server";
import { buildOfflineManifest } from "@/lib/offline/serverBank";

export const dynamic = "force-dynamic";

/** Que hay que descargar para poder usar la app sin red. */
export async function GET() {
  const manifest = buildOfflineManifest();

  return NextResponse.json(manifest, {
    headers: { "Cache-Control": "no-store" },
  });
}
