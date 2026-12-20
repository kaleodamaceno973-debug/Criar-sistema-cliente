import { sair } from "@/lib/ml/api";

export async function POST() {
  await sair();
  return Response.json({ ok: true });
}
