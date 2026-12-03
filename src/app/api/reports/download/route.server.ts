import { handleReportDownloadPost } from "@/lib/reports/download";

export async function POST(request: Request) {
  return handleReportDownloadPost(request);
}
