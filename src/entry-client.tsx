// @refresh reload
import { hydrate } from "solid-js/web";
import { StartClient, mount } from "@solidjs/start/client";

mount(() => <StartClient />, document.getElementById("app")!);
