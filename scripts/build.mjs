import { cp, mkdir, rm } from "node:fs/promises";

await rm(new URL("../www/", import.meta.url), { recursive: true, force: true });
await mkdir(new URL("../www/", import.meta.url), { recursive: true });
await cp(new URL("../index.html", import.meta.url), new URL("../www/index.html", import.meta.url));
await cp(new URL("../styles.css", import.meta.url), new URL("../www/styles.css", import.meta.url));
await cp(new URL("../app.js", import.meta.url), new URL("../www/app.js", import.meta.url));
