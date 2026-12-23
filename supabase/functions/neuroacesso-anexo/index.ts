import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3.25.76";
import { novoAnexoNeuroacesso } from "../_shared/neuroacesso-upload.ts";

const schema = z.object({ nome: z.string().min(1).max(255) }).strict();
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...corsHeaders, "Content-Type": "application/json" },
});

// Public form: grants upload-only access to a fresh, unguessable object.
// No arbitrary paths, downloads, object listing or replacement permissions.
Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return reply({ error: "Método não permitido" }, 405);
  try {
    const text = await req.text();
    if (text.length > 2000) return reply({ error: "Dados inválidos" }, 400);
    const parsed = schema.safeParse(JSON.parse(text));
    if (!parsed.success) return reply({ error: "Dados inválidos" }, 400);
    const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const path = novoAnexoNeuroacesso(parsed.data.nome, crypto.randomUUID());
    const { data, error } = await db.storage.from("neuroacesso").createSignedUploadUrl(path, { upsert: false });
    if (error) return reply({ error: "Não foi possível autorizar o anexo" }, 503);
    return reply({ path, token: data.token });
  } catch {
    return reply({ error: "Não foi possível autorizar o anexo" }, 400);
  }
});