import { NextRequest, NextResponse } from "next/server";
import { calculateQuote, QuoteInput } from "@/lib/pricing";

export async function POST(request: NextRequest) {
  const body = (await request.json()) as QuoteInput;
  const quote = calculateQuote(body);
  return NextResponse.json(quote);
}
