import { createHash, randomBytes } from "crypto";
import { cookies } from "next/headers";
import { respostaDeErro, urlDeLogin } from "@/lib/ml/api";

// Manda a pessoa para a tela de autorização do Mercado Livre (OAuth com PKCE).
export async function GET() {
  try {
    const state = randomBytes(16).toString("base64url");
    const verifier = randomBytes(48).toString("base64url");
    const challenge = createHash("sha256").update(verifier).digest("base64url");
    (await cookies()).set("ml_oauth", `${state}.${verifier}`, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 600,
    });
    return Response.redirect(urlDeLogin(state, challenge), 302);
  } catch (e) {
    return respostaDeErro(e);
  }
}
