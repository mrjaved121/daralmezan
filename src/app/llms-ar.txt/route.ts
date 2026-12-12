import { llmsResponse } from "@/lib/llms";

// /llms-ar.txt: text file for AI assistants (Arabic, short). Built in src/lib/llms.ts.
export function GET() {
  return llmsResponse("ar", false);
}
