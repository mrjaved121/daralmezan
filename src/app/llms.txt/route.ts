import { llmsResponse } from "@/lib/llms";

// /llms.txt: text file for AI assistants (English, short). Built in src/lib/llms.ts.
export function GET() {
  return llmsResponse("en", false);
}
