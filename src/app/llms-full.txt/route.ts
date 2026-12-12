import { llmsResponse } from "@/lib/llms";

// /llms-full.txt: text file for AI assistants (English, every service in detail). Built in src/lib/llms.ts.
export function GET() {
  return llmsResponse("en", true);
}
