import { handleBookingConfigGet } from "@/lib/booking/api";

export async function GET(request: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  return handleBookingConfigGet(request, kind);
}
