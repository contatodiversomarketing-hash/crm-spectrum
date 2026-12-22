create or replace function public.is_equipe(_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = _user_id)
$$;

revoke execute on function public.is_equipe(uuid) from public, anon;
grant execute on function public.is_equipe(uuid) to authenticated, service_role;

do $$
declare
  r record;
  t text;
  todas text[] := array['agendamentos','analise_contratacao','analise_rentabilidade','automacoes','avaliacao_ligacoes','call_recordings','clinicas','configuracoes_sistema','crm_etiquetas','desempenho_vendedoras','financeiro_lancamentos','insights_ia','interacoes_ia','lead_alertas','leads','logs_decisao','medicos','memorias_ia','pacientes','pipeline_colunas','pipelines','precificacao_ia','previsao_demanda','prontuario_anexos','prontuario_registros','relatorio_executivo_ia','relatorios_triagem','score_reativacao','transcricoes_ligacoes','uso_mensal_clinica','vendedoras','voice_memory'];
  tudo text[] := array['agendamentos','financeiro_lancamentos','interacoes_ia','lead_alertas','leads','pacientes','pipeline_colunas','pipelines','prontuario_anexos','prontuario_registros'];
  leitura text[] := array['analise_contratacao','analise_rentabilidade','avaliacao_ligacoes','call_recordings','clinicas','configuracoes_sistema','desempenho_vendedoras','medicos','precificacao_ia','previsao_demanda','relatorios_triagem','score_reativacao','transcricoes_ligacoes','uso_mensal_clinica','vendedoras','voice_memory','crm_etiquetas','insights_ia','logs_decisao','relatorio_executivo_ia','automacoes','memorias_ia'];
  inclusao text[] := array['crm_etiquetas','insights_ia','logs_decisao','relatorio_executivo_ia','automacoes','memorias_ia'];
  edicao text[] := array['automacoes','memorias_ia'];
begin
  for r in
    select tablename, policyname from pg_policies
    where schemaname = 'public' and tablename = any(todas)
      and (qual = 'true' or with_check = 'true')
  loop
    execute format('drop policy %I on public.%I', r.policyname, r.tablename);
  end loop;

  foreach t in array tudo loop
    execute format('create policy %I on public.%I for all to authenticated using ((select public.is_equipe((select auth.uid())))) with check ((select public.is_equipe((select auth.uid()))))', 'equipe_gerencia_' || t, t);
  end loop;
  foreach t in array leitura loop
    execute format('create policy %I on public.%I for select to authenticated using ((select public.is_equipe((select auth.uid()))))', 'equipe_le_' || t, t);
  end loop;
  foreach t in array inclusao loop
    execute format('create policy %I on public.%I for insert to authenticated with check ((select public.is_equipe((select auth.uid()))))', 'equipe_inclui_' || t, t);
  end loop;
  foreach t in array edicao loop
    execute format('create policy %I on public.%I for update to authenticated using ((select public.is_equipe((select auth.uid())))) with check ((select public.is_equipe((select auth.uid()))))', 'equipe_edita_' || t, t);
  end loop;
end $$;

drop policy if exists "Allow public update to audio bucket" on storage.objects;
drop policy if exists "Allow public upload to audio bucket" on storage.objects;
drop policy if exists "Service role upload audio" on storage.objects;
drop policy if exists "Auth can delete lead docs" on storage.objects;
drop policy if exists "Auth can read lead docs" on storage.objects;
drop policy if exists "Auth can upload lead docs" on storage.objects;
drop policy if exists "Authenticated delete prontuarios" on storage.objects;
drop policy if exists "Authenticated read prontuarios" on storage.objects;
drop policy if exists "Authenticated update prontuarios" on storage.objects;
drop policy if exists "Authenticated write prontuarios" on storage.objects;
drop policy if exists "Authenticated users can delete training files" on storage.objects;
drop policy if exists "Authenticated users can upload training files" on storage.objects;

create policy "Equipe le documentos de leads" on storage.objects for select to authenticated
  using (bucket_id = 'lead-documentos' and (select public.is_equipe((select auth.uid()))));
create policy "Equipe envia documentos de leads" on storage.objects for insert to authenticated
  with check (bucket_id = 'lead-documentos' and (select public.is_equipe((select auth.uid()))));
create policy "Equipe apaga documentos de leads" on storage.objects for delete to authenticated
  using (bucket_id = 'lead-documentos' and (select public.is_equipe((select auth.uid()))));

create policy "Equipe le prontuarios" on storage.objects for select to authenticated
  using (bucket_id = 'prontuarios' and (select public.is_equipe((select auth.uid()))));
create policy "Equipe envia prontuarios" on storage.objects for insert to authenticated
  with check (bucket_id = 'prontuarios' and (select public.is_equipe((select auth.uid()))));
create policy "Equipe atualiza prontuarios" on storage.objects for update to authenticated
  using (bucket_id = 'prontuarios' and (select public.is_equipe((select auth.uid()))))
  with check (bucket_id = 'prontuarios' and (select public.is_equipe((select auth.uid()))));
create policy "Equipe apaga prontuarios" on storage.objects for delete to authenticated
  using (bucket_id = 'prontuarios' and (select public.is_equipe((select auth.uid()))));

create policy "Admin envia arquivos de treinamento" on storage.objects for insert to authenticated
  with check (bucket_id = 'treinamento-arquivos' and (select public.has_role((select auth.uid()), 'admin'::public.app_role)));
create policy "Admin apaga arquivos de treinamento" on storage.objects for delete to authenticated
  using (bucket_id = 'treinamento-arquivos' and (select public.has_role((select auth.uid()), 'admin'::public.app_role)));