
import { serve } from "@akanjs/service";

export class QwerService extends serve("qwer" as const, { serverMode: "batch" }, () => ({})) {}
