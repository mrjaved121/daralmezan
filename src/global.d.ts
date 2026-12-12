import type { routing } from "@/i18n/routing";
import type messages from "./messages/en.json";

// Makes translation keys type-safe: a typo in a key is a build error.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
