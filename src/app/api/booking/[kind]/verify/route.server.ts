import { handleBookingVerifyPost } from "@/lib/booking/api";

export async function POST(request: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  return handleBookingVerifyPost(request, kind);
}
