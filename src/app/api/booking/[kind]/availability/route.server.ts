import { handleBookingAvailabilityGet } from "@/lib/booking/api";

export async function GET(request: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  return handleBookingAvailabilityGet(request, kind);
}
