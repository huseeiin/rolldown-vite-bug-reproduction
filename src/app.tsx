import { Link, MetaProvider } from "@solidjs/meta";
import { FileRoutes } from "@solidjs/start/router";
import { Router } from "@solidjs/router";
import { Suspense } from "solid-js";
import { getRequestEvent, isServer } from "solid-js/web";

export default function App() {
  return (
    <Suspense>
      <MetaProvider>
        <Router>
          <FileRoutes />
        </Router>
      </MetaProvider>
    </Suspense>
  );
}
