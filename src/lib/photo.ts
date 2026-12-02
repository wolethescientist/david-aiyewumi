import { existsSync } from "node:fs";
import path from "node:path";

const CANDIDATES = ["david.jpg", "david.jpeg", "david.png", "david.webp"];

/** Returns the public path of David's photo if one has been added to /public, else null. */
export function findPhoto(): string | null {
  const file = CANDIDATES.find((name) => existsSync(path.join(process.cwd(), "public", name)));
  return file ? `/${file}` : null;
}
