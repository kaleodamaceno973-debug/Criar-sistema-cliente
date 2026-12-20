import { cookies } from "next/headers";
import { trocarCodigo } from "@/lib/ml/api";

// O Mercado Livre volta para cá depois que a pessoa autoriza.
export async function GET(req: Request) {
  const url = new URL(req.url);
  const volta = (msg?: string) =>
    Response.redirect(new URL(`/mercado-livre${msg ? `?erro=${encodeURIComponent(msg)}` : ""}`, url), 302);
  const jar = await cookies();
  const [state, verifier] = (jar.get("ml_oauth")?.value ?? "").split(".");
  jar.delete("ml_oauth");
  const code = url.searchParams.get("code");
  if (!code) return volta("A autorização foi cancelada.");
  if (!state || state !== url.searchParams.get("state")) return volta("A conexão expirou. Tente de novo.");
  try {
    await trocarCodigo(code, verifier);
    return volta();
  } catch (e) {
    return volta(e instanceof Error ? e.message : "Não deu para conectar.");
  }
}
