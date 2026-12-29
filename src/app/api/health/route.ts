import { NextResponse } from "next/server";
import { CATALOG_STATS } from "@/data/tools";

export function GET() {
  return NextResponse.json({
    status: "ok",
    catalog: CATALOG_STATS,
  });
}
