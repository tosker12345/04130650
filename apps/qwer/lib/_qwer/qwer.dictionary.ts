
import { serviceDictionary } from "@akanjs/dictionary";

import type { QwerEndpoint } from "./qwer.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<QwerEndpoint>((fn) => ({}))
  .translate({});
