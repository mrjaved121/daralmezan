import { llmsResponse } from "@/lib/llms";

// /llms-full-ar.txt: text file for AI assistants (Arabic, every service in detail). Built in src/lib/llms.ts.
export function GET() {
  return llmsResponse("ar", true);
}
