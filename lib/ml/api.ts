import { cookies } from "next/headers";

// Conversa com a API oficial do Mercado Livre usando a conta que a pessoa conectou.
// Os tokens ficam num cookie protegido (httpOnly) no navegador dela.

export const API = "https://api.mercadolibre.com";
const AUTH = "https://auth.mercadolivre.com.br/authorization";
const COOKIE = "ml_sessao";

type Sessao = { access: string; refresh: string; expira: number; userId: number };

export function config() {
  const clientId = process.env.ML_CLIENT_ID;
  const secret = process.env.ML_CLIENT_SECRET;
  const redirect = process.env.ML_REDIRECT_URI;
  if (!clientId || !secret || !redirect)
    throw new ErroML(
      "Faltam as variáveis ML_CLIENT_ID, ML_CLIENT_SECRET e ML_REDIRECT_URI. Crie o app em developers.mercadolivre.com.br e coloque os dados na Vercel.",
      500,
    );
  return { clientId, secret, redirect };
}

export class ErroML extends Error {
  constructor(msg: string, public status = 400) {
    super(msg);
  }
}

export function urlDeLogin(state: string, challenge: string) {
  const { clientId, redirect } = config();
  const p = new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    redirect_uri: redirect,
    state,
    code_challenge: challenge,
    code_challenge_method: "S256",
  });
  return `${AUTH}?${p}`;
}

async function pedirToken(corpo: Record<string, string>): Promise<Sessao> {
  const { clientId, secret } = config();
  const r = await fetch(`${API}/oauth/token`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", accept: "application/json" },
    body: new URLSearchParams({ client_id: clientId, client_secret: secret, ...corpo }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new ErroML(`O Mercado Livre recusou a conexão: ${j.message ?? j.error ?? r.status}`, 401);
  return {
    access: j.access_token,
    refresh: j.refresh_token,
    expira: Date.now() + (j.expires_in ?? 21600) * 1000,
    userId: j.user_id,
  };
}

export async function trocarCodigo(code: string, verifier: string) {
  const { redirect } = config();
  const s = await pedirToken({ grant_type: "authorization_code", code, redirect_uri: redirect, code_verifier: verifier });
  await salvar(s);
}

async function salvar(s: Sessao) {
  (await cookies()).set(COOKIE, Buffer.from(JSON.stringify(s)).toString("base64url"), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 180,
  });
}

export async function sair() {
  (await cookies()).delete(COOKIE);
}

async function sessao(): Promise<Sessao> {
  const c = (await cookies()).get(COOKIE)?.value;
  if (!c) throw new ErroML("Conecte sua conta do Mercado Livre.", 401);
  let s: Sessao;
  try {
    s = JSON.parse(Buffer.from(c, "base64url").toString());
  } catch {
    throw new ErroML("Conecte sua conta do Mercado Livre de novo.", 401);
  }
  if (s.expira - Date.now() < 60_000) {
    s = await pedirToken({ grant_type: "refresh_token", refresh_token: s.refresh });
    await salvar(s);
  }
  return s;
}

export async function usuarioId() {
  return (await sessao()).userId;
}

// Chamada autenticada. Devolve o JSON ou lança um erro legível.
export async function ml<T = any>(caminho: string, init: RequestInit = {}): Promise<T> {
  const s = await sessao();
  const r = await fetch(`${API}${caminho}`, {
    ...init,
    headers: {
      authorization: `Bearer ${s.access}`,
      accept: "application/json",
      ...(init.body ? { "content-type": "application/json" } : {}),
      ...init.headers,
    },
    cache: "no-store",
  });
  const texto = await r.text();
  let j: any = {};
  try {
    j = texto ? JSON.parse(texto) : {};
  } catch {
    j = { message: texto };
  }
  if (!r.ok) {
    const causa = Array.isArray(j.cause) ? j.cause.map((c: any) => c.message ?? c.code).filter(Boolean).join("; ") : "";
    throw new ErroML(`${j.message ?? j.error ?? `Erro ${r.status}`}${causa ? ` (${causa})` : ""}`, r.status);
  }
  return j as T;
}

export function respostaDeErro(e: unknown) {
  const msg = e instanceof Error ? e.message : String(e);
  const status = e instanceof ErroML ? e.status : 500;
  return Response.json({ erro: msg }, { status });
}
