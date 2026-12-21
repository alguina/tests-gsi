import { NextResponse } from "next/server";
import { loadOfflineBankPage } from "@/lib/offline/serverBank";
import { OFFLINE_BANK_VERSION } from "@/lib/offline/types";

export const dynamic = "force-dynamic";

/**
 * Pagina del banco descargable. La app la recorre en bucle y guarda cada tanda
 * en IndexedDB; sin red no se vuelve a llamar.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const cursor = Number(url.searchParams.get("cursor") ?? "0");
  const limit = Number(url.searchParams.get("limit") ?? "120");

  try {
    const page = await loadOfflineBankPage(cursor, limit);

    return NextResponse.json(
      {
        version: OFFLINE_BANK_VERSION,
        total: page.total,
        nextCursor: page.nextCursor,
        items: page.items,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";

    return NextResponse.json(
      { error: message },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
