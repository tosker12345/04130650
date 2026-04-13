
import { endpoint, internal } from "@akanjs/signal";

import * as srv from "../srv";

export class QwerInternal extends internal(srv.qwer, () => ({})) {}

export class QwerEndpoint extends endpoint(srv.qwer, () => ({})) {}
  