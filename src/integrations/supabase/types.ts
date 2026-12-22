export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      agendamentos: {
        Row: {
          aviso_bloqueio_em: string | null
          bloqueado_por_pagamento: boolean
          clinica_id: string | null
          criado_em: string
          data_hora: string
          duracao_min: number
          id: string
          lembrete_restante_em: string | null
          lembrete_sinal_em: string | null
          observacoes: string | null
          paciente_id: string | null
          paciente_nome: string | null
          procedimento: string | null
          profissional: string | null
          restante_pago: boolean
          restante_pago_em: string | null
          restante_valor: number | null
          sala: string | null
          sinal_pago: boolean
          sinal_pago_em: string | null
          sinal_valor: number | null
          status: string
          tipo: string
          valor_total: number
        }
        ComputedFields: never
        Insert: {
          aviso_bloqueio_em?: string | null
          bloqueado_por_pagamento?: boolean
          clinica_id?: string | null
          criado_em?: string
          data_hora: string
          duracao_min?: number
          id?: string
          lembrete_restante_em?: string | null
          lembrete_sinal_em?: string | null
          observacoes?: string | null
          paciente_id?: string | null
          paciente_nome?: string | null
          procedimento?: string | null
          profissional?: string | null
          restante_pago?: boolean
          restante_pago_em?: string | null
          restante_valor?: number | null
          sala?: string | null
          sinal_pago?: boolean
          sinal_pago_em?: string | null
          sinal_valor?: number | null
          status?: string
          tipo?: string
          valor_total?: number
        }
        Update: {
          aviso_bloqueio_em?: string | null
          bloqueado_por_pagamento?: boolean
          clinica_id?: string | null
          criado_em?: string
          data_hora?: string
          duracao_min?: number
          id?: string
          lembrete_restante_em?: string | null
          lembrete_sinal_em?: string | null
          observacoes?: string | null
          paciente_id?: string | null
          paciente_nome?: string | null
          procedimento?: string | null
          profissional?: string | null
          restante_pago?: boolean
          restante_pago_em?: string | null
          restante_valor?: number | null
          sala?: string | null
          sinal_pago?: boolean
          sinal_pago_em?: string | null
          sinal_valor?: number | null
          status?: string
          tipo?: string
          valor_total?: number
        }
        Relationships: [
          {
            foreignKeyName: "agendamentos_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agendamentos_paciente_id_fkey"
            columns: ["paciente_id"]
            isOneToOne: false
            referencedRelation: "pacientes"
            referencedColumns: ["id"]
          },
        ]
      }
      analise_contratacao: {
        Row: {
          cargo: string
          clinica_id: string | null
          criado_em: string
          dados: Json | null
          id: string
          recomendacao: string | null
        }
        ComputedFields: never
        Insert: {
          cargo: string
          clinica_id?: string | null
          criado_em?: string
          dados?: Json | null
          id?: string
          recomendacao?: string | null
        }
        Update: {
          cargo?: string
          clinica_id?: string | null
          criado_em?: string
          dados?: Json | null
          id?: string
          recomendacao?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "analise_contratacao_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      analise_rentabilidade: {
        Row: {
          clinica_id: string | null
          criado_em: string
          custo: number | null
          id: string
          margem: number | null
          procedimento: string
          receita: number | null
          recomendacao: string | null
        }
        ComputedFields: never
        Insert: {
          clinica_id?: string | null
          criado_em?: string
          custo?: number | null
          id?: string
          margem?: number | null
          procedimento: string
          receita?: number | null
          recomendacao?: string | null
        }
        Update: {
          clinica_id?: string | null
          criado_em?: string
          custo?: number | null
          id?: string
          margem?: number | null
          procedimento?: string
          receita?: number | null
          recomendacao?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "analise_rentabilidade_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      automacoes: {
        Row: {
          clinica_id: string | null
          criado_em: string
          data_execucao: string | null
          id: string
          paciente_externo_id: string
          payload: Json | null
          respondeu: boolean
          sistema_alvo: string
          status: string
          tipo: string
        }
        ComputedFields: never
        Insert: {
          clinica_id?: string | null
          criado_em?: string
          data_execucao?: string | null
          id?: string
          paciente_externo_id: string
          payload?: Json | null
          respondeu?: boolean
          sistema_alvo: string
          status?: string
          tipo: string
        }
        Update: {
          clinica_id?: string | null
          criado_em?: string
          data_execucao?: string | null
          id?: string
          paciente_externo_id?: string
          payload?: Json | null
          respondeu?: boolean
          sistema_alvo?: string
          status?: string
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "automacoes_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      avaliacao_ligacoes: {
        Row: {
          clinica_id: string | null
          criado_em: string
          erros_detectados: string[] | null
          id: string
          nota_abertura: number
          nota_escuta_ativa: number
          nota_fechamento: number
          nota_gatilhos: number
          nota_geral: number
          nota_identificacao_dor: number
          nota_objecao_apa: number
          nota_rapport: number
          nota_seguranca_emocional: number
          pontos_fortes: string[] | null
          resultado_venda: boolean
          sugestao_pratica: string | null
          tecnica_recomendada: string | null
          transcricao_ligacao_id: string | null
          transcricao_texto: string
          vendedora_id: string | null
        }
        ComputedFields: never
        Insert: {
          clinica_id?: string | null
          criado_em?: string
          erros_detectados?: string[] | null
          id?: string
          nota_abertura?: number
          nota_escuta_ativa?: number
          nota_fechamento?: number
          nota_gatilhos?: number
          nota_geral?: number
          nota_identificacao_dor?: number
          nota_objecao_apa?: number
          nota_rapport?: number
          nota_seguranca_emocional?: number
          pontos_fortes?: string[] | null
          resultado_venda?: boolean
          sugestao_pratica?: string | null
          tecnica_recomendada?: string | null
          transcricao_ligacao_id?: string | null
          transcricao_texto: string
          vendedora_id?: string | null
        }
        Update: {
          clinica_id?: string | null
          criado_em?: string
          erros_detectados?: string[] | null
          id?: string
          nota_abertura?: number
          nota_escuta_ativa?: number
          nota_fechamento?: number
          nota_gatilhos?: number
          nota_geral?: number
          nota_identificacao_dor?: number
          nota_objecao_apa?: number
          nota_rapport?: number
          nota_seguranca_emocional?: number
          pontos_fortes?: string[] | null
          resultado_venda?: boolean
          sugestao_pratica?: string | null
          tecnica_recomendada?: string | null
          transcricao_ligacao_id?: string | null
          transcricao_texto?: string
          vendedora_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "avaliacao_ligacoes_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "avaliacao_ligacoes_transcricao_ligacao_id_fkey"
            columns: ["transcricao_ligacao_id"]
            isOneToOne: false
            referencedRelation: "transcricoes_ligacoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "avaliacao_ligacoes_vendedora_id_fkey"
            columns: ["vendedora_id"]
            isOneToOne: false
            referencedRelation: "vendedoras"
            referencedColumns: ["id"]
          },
        ]
      }
      aviso_espera_config: {
        Row: {
          endpoint: string
          id: boolean
          token: string
        }
        ComputedFields: never
        Insert: {
          endpoint: string
          id?: boolean
          token?: string
        }
        Update: {
          endpoint?: string
          id?: boolean
          token?: string
        }
        Relationships: []
      }
      avisos_espera_atendimento: {
        Row: {
          destino: string
          episodio: string
          estado: string
          inicio_espera: string
          telefone: string
          ultima_recebida: string
        }
        ComputedFields: never
        Insert: {
          destino: string
          episodio?: string
          estado?: string
          inicio_espera: string
          telefone: string
          ultima_recebida: string
        }
        Update: {
          destino?: string
          episodio?: string
          estado?: string
          inicio_espera?: string
          telefone?: string
          ultima_recebida?: string
        }
        Relationships: []
      }
      call_events: {
        Row: {
          call_id: string | null
          created_at: string
          event: string
          id: string
          payload: Json | null
        }
        ComputedFields: never
        Insert: {
          call_id?: string | null
          created_at?: string
          event: string
          id?: string
          payload?: Json | null
        }
        Update: {
          call_id?: string | null
          created_at?: string
          event?: string
          id?: string
          payload?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "call_events_call_id_fkey"
            columns: ["call_id"]
            isOneToOne: false
            referencedRelation: "calls"
            referencedColumns: ["id"]
          },
        ]
      }
      call_recordings: {
        Row: {
          analyzed: boolean
          call_sid: string
          created_at: string
          duration: number
          id: string
          recording_url: string
        }
        ComputedFields: never
        Insert: {
          analyzed?: boolean
          call_sid: string
          created_at?: string
          duration?: number
          id?: string
          recording_url: string
        }
        Update: {
          analyzed?: boolean
          call_sid?: string
          created_at?: string
          duration?: number
          id?: string
          recording_url?: string
        }
        Relationships: []
      }
      calls: {
        Row: {
          agent_user_id: string | null
          answered_at: string | null
          client_name: string | null
          created_at: string
          direction: string
          duration_seconds: number | null
          ended_at: string | null
          id: string
          lead_id: string | null
          metadata: NonNullable<Json>
          paciente_id: string | null
          phone_number: string
          recording_url: string | null
          started_at: string
          status: string
          transcription: string | null
          twilio_call_sid: string | null
        }
        ComputedFields: never
        Insert: {
          agent_user_id?: string | null
          answered_at?: string | null
          client_name?: string | null
          created_at?: string
          direction?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          lead_id?: string | null
          metadata?: NonNullable<Json>
          paciente_id?: string | null
          phone_number: string
          recording_url?: string | null
          started_at?: string
          status?: string
          transcription?: string | null
          twilio_call_sid?: string | null
        }
        Update: {
          agent_user_id?: string | null
          answered_at?: string | null
          client_name?: string | null
          created_at?: string
          direction?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          lead_id?: string | null
          metadata?: NonNullable<Json>
          paciente_id?: string | null
          phone_number?: string
          recording_url?: string | null
          started_at?: string
          status?: string
          transcription?: string | null
          twilio_call_sid?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "calls_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calls_paciente_id_fkey"
            columns: ["paciente_id"]
            isOneToOne: false
            referencedRelation: "pacientes"
            referencedColumns: ["id"]
          },
        ]
      }
      captacao_inscricoes: {
        Row: {
          consentimento: boolean
          created_at: string
          id: string
          lead_id: string
          nome: string
          oferta_id: string
          origem: NonNullable<Json>
          request_id: string
          telefone: string
        }
        ComputedFields: never
        Insert: {
          consentimento: boolean
          created_at?: string
          id?: string
          lead_id: string
          nome: string
          oferta_id: string
          origem?: NonNullable<Json>
          request_id: string
          telefone: string
        }
        Update: {
          consentimento?: boolean
          created_at?: string
          id?: string
          lead_id?: string
          nome?: string
          oferta_id?: string
          origem?: NonNullable<Json>
          request_id?: string
          telefone?: string
        }
        Relationships: [
          {
            foreignKeyName: "captacao_inscricoes_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "captacao_inscricoes_oferta_id_fkey"
            columns: ["oferta_id"]
            isOneToOne: false
            referencedRelation: "captacao_ofertas"
            referencedColumns: ["id"]
          },
        ]
      }
      captacao_ofertas: {
        Row: {
          ativo: boolean
          coluna_chave: string
          created_at: string
          descricao: string
          id: string
          pipeline_id: string
          slug: string
          titulo: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          coluna_chave: string
          created_at?: string
          descricao?: string
          id?: string
          pipeline_id: string
          slug: string
          titulo: string
          whatsapp: string
        }
        Update: {
          ativo?: boolean
          coluna_chave?: string
          created_at?: string
          descricao?: string
          id?: string
          pipeline_id?: string
          slug?: string
          titulo?: string
          whatsapp?: string
        }
        Relationships: [
          {
            foreignKeyName: "captacao_ofertas_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "pipelines"
            referencedColumns: ["id"]
          },
        ]
      }
      clinicas: {
        Row: {
          ativo: boolean
          criado_em: string
          id: string
          limite_ligacoes: number
          limite_whatsapp: number
          nome: string
          plano: Database["public"]["Enums"]["plano_clinica"]
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          criado_em?: string
          id?: string
          limite_ligacoes?: number
          limite_whatsapp?: number
          nome: string
          plano?: Database["public"]["Enums"]["plano_clinica"]
        }
        Update: {
          ativo?: boolean
          criado_em?: string
          id?: string
          limite_ligacoes?: number
          limite_whatsapp?: number
          nome?: string
          plano?: Database["public"]["Enums"]["plano_clinica"]
        }
        Relationships: []
      }
      configuracoes_sistema: {
        Row: {
          criado_em: string
          dias_semana: string
          horario_fim: string
          horario_inicio: string
          id: string
          modo_supervisao_ativo: boolean
          nivel_autonomia: number
          telefone_ativo: boolean
          whatsapp_ativo: boolean
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          dias_semana?: string
          horario_fim?: string
          horario_inicio?: string
          id?: string
          modo_supervisao_ativo?: boolean
          nivel_autonomia?: number
          telefone_ativo?: boolean
          whatsapp_ativo?: boolean
        }
        Update: {
          criado_em?: string
          dias_semana?: string
          horario_fim?: string
          horario_inicio?: string
          id?: string
          modo_supervisao_ativo?: boolean
          nivel_autonomia?: number
          telefone_ativo?: boolean
          whatsapp_ativo?: boolean
        }
        Relationships: []
      }
      consultant_scores: {
        Row: {
          agent_user_id: string | null
          call_id: string | null
          cordialidade: number | null
          created_at: string
          fechamento: number | null
          feedback: string | null
          id: string
          nota_geral: number | null
          objecoes: number | null
          rapport: number | null
        }
        ComputedFields: never
        Insert: {
          agent_user_id?: string | null
          call_id?: string | null
          cordialidade?: number | null
          created_at?: string
          fechamento?: number | null
          feedback?: string | null
          id?: string
          nota_geral?: number | null
          objecoes?: number | null
          rapport?: number | null
        }
        Update: {
          agent_user_id?: string | null
          call_id?: string | null
          cordialidade?: number | null
          created_at?: string
          fechamento?: number | null
          feedback?: string | null
          id?: string
          nota_geral?: number | null
          objecoes?: number | null
          rapport?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "consultant_scores_call_id_fkey"
            columns: ["call_id"]
            isOneToOne: false
            referencedRelation: "calls"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_etiquetas: {
        Row: {
          cor: string
          criado_em: string
          id: string
          nome: string
        }
        ComputedFields: never
        Insert: {
          cor?: string
          criado_em?: string
          id?: string
          nome: string
        }
        Update: {
          cor?: string
          criado_em?: string
          id?: string
          nome?: string
        }
        Relationships: []
      }
      desempenho_vendedoras: {
        Row: {
          atualizado_em: string
          clinica_id: string | null
          criado_em: string
          id: string
          media_abertura: number
          media_escuta_ativa: number
          media_fechamento: number
          media_gatilhos: number
          media_geral: number
          media_identificacao_dor: number
          media_objecao_apa: number
          media_rapport: number
          media_seguranca_emocional: number
          taxa_conversao: number
          total_ligacoes_avaliadas: number
          vendedora_id: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          clinica_id?: string | null
          criado_em?: string
          id?: string
          media_abertura?: number
          media_escuta_ativa?: number
          media_fechamento?: number
          media_gatilhos?: number
          media_geral?: number
          media_identificacao_dor?: number
          media_objecao_apa?: number
          media_rapport?: number
          media_seguranca_emocional?: number
          taxa_conversao?: number
          total_ligacoes_avaliadas?: number
          vendedora_id: string
        }
        Update: {
          atualizado_em?: string
          clinica_id?: string | null
          criado_em?: string
          id?: string
          media_abertura?: number
          media_escuta_ativa?: number
          media_fechamento?: number
          media_gatilhos?: number
          media_geral?: number
          media_identificacao_dor?: number
          media_objecao_apa?: number
          media_rapport?: number
          media_seguranca_emocional?: number
          taxa_conversao?: number
          total_ligacoes_avaliadas?: number
          vendedora_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "desempenho_vendedoras_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "desempenho_vendedoras_vendedora_id_fkey"
            columns: ["vendedora_id"]
            isOneToOne: true
            referencedRelation: "vendedoras"
            referencedColumns: ["id"]
          },
        ]
      }
      financeiro_lancamentos: {
        Row: {
          atualizado_em: string
          comprovante_path: string | null
          comprovantes: string[]
          criado_em: string
          data_pagamento: string | null
          descricao: string
          forma_pagamento: string | null
          id: string
          observacoes: string | null
          paciente_id: string
          pago: boolean
          parcelas: number
          restante_comprovante_path: string | null
          restante_data: string | null
          restante_forma: string | null
          restante_pago: boolean
          sinal_comprovante_path: string | null
          sinal_data: string | null
          sinal_forma: string | null
          sinal_pago: boolean
          sinal_valor: number | null
          tem_sinal: boolean
          valor: number
          valor_parcela: number | null
          vencimento: string | null
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          comprovante_path?: string | null
          comprovantes?: string[]
          criado_em?: string
          data_pagamento?: string | null
          descricao: string
          forma_pagamento?: string | null
          id?: string
          observacoes?: string | null
          paciente_id: string
          pago?: boolean
          parcelas?: number
          restante_comprovante_path?: string | null
          restante_data?: string | null
          restante_forma?: string | null
          restante_pago?: boolean
          sinal_comprovante_path?: string | null
          sinal_data?: string | null
          sinal_forma?: string | null
          sinal_pago?: boolean
          sinal_valor?: number | null
          tem_sinal?: boolean
          valor?: number
          valor_parcela?: number | null
          vencimento?: string | null
        }
        Update: {
          atualizado_em?: string
          comprovante_path?: string | null
          comprovantes?: string[]
          criado_em?: string
          data_pagamento?: string | null
          descricao?: string
          forma_pagamento?: string | null
          id?: string
          observacoes?: string | null
          paciente_id?: string
          pago?: boolean
          parcelas?: number
          restante_comprovante_path?: string | null
          restante_data?: string | null
          restante_forma?: string | null
          restante_pago?: boolean
          sinal_comprovante_path?: string | null
          sinal_data?: string | null
          sinal_forma?: string | null
          sinal_pago?: boolean
          sinal_valor?: number | null
          tem_sinal?: boolean
          valor?: number
          valor_parcela?: number | null
          vencimento?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "financeiro_lancamentos_paciente_id_fkey"
            columns: ["paciente_id"]
            isOneToOne: false
            referencedRelation: "pacientes"
            referencedColumns: ["id"]
          },
        ]
      }
      insights_ia: {
        Row: {
          clinica_id: string | null
          criado_em: string
          descricao: string
          id: string
          impacto_estimado: string | null
          tipo: string
        }
        ComputedFields: never
        Insert: {
          clinica_id?: string | null
          criado_em?: string
          descricao: string
          id?: string
          impacto_estimado?: string | null
          tipo: string
        }
        Update: {
          clinica_id?: string | null
          criado_em?: string
          descricao?: string
          id?: string
          impacto_estimado?: string | null
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "insights_ia_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      interacoes_ia: {
        Row: {
          atendente_humano: string | null
          canal: string
          clinica_id: string | null
          criado_em: string
          estado_conversa: string | null
          id: string
          intencao_detectada: string | null
          mensagem_usuario: string | null
          paciente_externo_id: string
          resposta_final: string | null
          resposta_sugerida: string | null
          sistema_origem: string
          supervisionado: boolean
          whatsapp_erro: string | null
          whatsapp_message_id: string | null
          whatsapp_status: string | null
        }
        ComputedFields: never
        Insert: {
          atendente_humano?: string | null
          canal: string
          clinica_id?: string | null
          criado_em?: string
          estado_conversa?: string | null
          id?: string
          intencao_detectada?: string | null
          mensagem_usuario?: string | null
          paciente_externo_id: string
          resposta_final?: string | null
          resposta_sugerida?: string | null
          sistema_origem: string
          supervisionado?: boolean
          whatsapp_erro?: string | null
          whatsapp_message_id?: string | null
          whatsapp_status?: string | null
        }
        Update: {
          atendente_humano?: string | null
          canal?: string
          clinica_id?: string | null
          criado_em?: string
          estado_conversa?: string | null
          id?: string
          intencao_detectada?: string | null
          mensagem_usuario?: string | null
          paciente_externo_id?: string
          resposta_final?: string | null
          resposta_sugerida?: string | null
          sistema_origem?: string
          supervisionado?: boolean
          whatsapp_erro?: string | null
          whatsapp_message_id?: string | null
          whatsapp_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "interacoes_ia_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_alertas: {
        Row: {
          atualizado_em: string
          concluido: boolean
          criado_em: string
          descricao: string | null
          id: string
          lead_id: string
          lembrar_em: string
          titulo: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          concluido?: boolean
          criado_em?: string
          descricao?: string | null
          id?: string
          lead_id: string
          lembrar_em: string
          titulo: string
        }
        Update: {
          atualizado_em?: string
          concluido?: boolean
          criado_em?: string
          descricao?: string | null
          id?: string
          lead_id?: string
          lembrar_em?: string
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_alertas_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          bairro: string | null
          cep: string | null
          cidade: string | null
          clinica_id: string | null
          cpf: string | null
          criado_em: string
          dados_triagem: Json | null
          data_nascimento: string | null
          documentos: NonNullable<Json>
          email: string | null
          estado: string | null
          etiquetas: string[]
          followup_etapa: number
          followup_finalizado: boolean
          followup_ultimo_envio: string | null
          id: string
          logradouro: string | null
          medico_preferido: string | null
          nao_lidas: number
          nome: string | null
          nome_filho: string | null
          numero: string | null
          observacoes: string | null
          origem: string | null
          origem_externa_id: string | null
          pipeline_id: string | null
          reuniao_em: string | null
          status: string
          status_pipeline: string
          telefone: string | null
          ultima_interacao: string | null
          ultima_msg_recebida_em: string | null
        }
        ComputedFields: never
        Insert: {
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          clinica_id?: string | null
          cpf?: string | null
          criado_em?: string
          dados_triagem?: Json | null
          data_nascimento?: string | null
          documentos?: NonNullable<Json>
          email?: string | null
          estado?: string | null
          etiquetas?: string[]
          followup_etapa?: number
          followup_finalizado?: boolean
          followup_ultimo_envio?: string | null
          id?: string
          logradouro?: string | null
          medico_preferido?: string | null
          nao_lidas?: number
          nome?: string | null
          nome_filho?: string | null
          numero?: string | null
          observacoes?: string | null
          origem?: string | null
          origem_externa_id?: string | null
          pipeline_id?: string | null
          reuniao_em?: string | null
          status?: string
          status_pipeline?: string
          telefone?: string | null
          ultima_interacao?: string | null
          ultima_msg_recebida_em?: string | null
        }
        Update: {
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          clinica_id?: string | null
          cpf?: string | null
          criado_em?: string
          dados_triagem?: Json | null
          data_nascimento?: string | null
          documentos?: NonNullable<Json>
          email?: string | null
          estado?: string | null
          etiquetas?: string[]
          followup_etapa?: number
          followup_finalizado?: boolean
          followup_ultimo_envio?: string | null
          id?: string
          logradouro?: string | null
          medico_preferido?: string | null
          nao_lidas?: number
          nome?: string | null
          nome_filho?: string | null
          numero?: string | null
          observacoes?: string | null
          origem?: string | null
          origem_externa_id?: string | null
          pipeline_id?: string | null
          reuniao_em?: string | null
          status?: string
          status_pipeline?: string
          telefone?: string | null
          ultima_interacao?: string | null
          ultima_msg_recebida_em?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "pipelines"
            referencedColumns: ["id"]
          },
        ]
      }
      locks_processamento: {
        Row: {
          criado_em: string
          numero: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          numero: string
        }
        Update: {
          criado_em?: string
          numero?: string
        }
        Relationships: []
      }
      logs_decisao: {
        Row: {
          clinica_id: string | null
          confianca: number | null
          criado_em: string
          dados_entrada: Json | null
          decisao: string | null
          evento: string
          id: string
          regra_aplicada: string | null
        }
        ComputedFields: never
        Insert: {
          clinica_id?: string | null
          confianca?: number | null
          criado_em?: string
          dados_entrada?: Json | null
          decisao?: string | null
          evento: string
          id?: string
          regra_aplicada?: string | null
        }
        Update: {
          clinica_id?: string | null
          confianca?: number | null
          criado_em?: string
          dados_entrada?: Json | null
          decisao?: string | null
          evento?: string
          id?: string
          regra_aplicada?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "logs_decisao_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      medicos: {
        Row: {
          ativo: boolean
          criado_em: string
          crm: string | null
          dias_atendimento: string | null
          especialidade: string
          horario_fim: string | null
          horario_inicio: string | null
          id: string
          nome: string
          observacoes: string | null
          valor_consulta: number | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          criado_em?: string
          crm?: string | null
          dias_atendimento?: string | null
          especialidade?: string
          horario_fim?: string | null
          horario_inicio?: string | null
          id?: string
          nome: string
          observacoes?: string | null
          valor_consulta?: number | null
        }
        Update: {
          ativo?: boolean
          criado_em?: string
          crm?: string | null
          dias_atendimento?: string | null
          especialidade?: string
          horario_fim?: string | null
          horario_inicio?: string | null
          id?: string
          nome?: string
          observacoes?: string | null
          valor_consulta?: number | null
        }
        Relationships: []
      }
      memorias_ia: {
        Row: {
          bloqueio_ate: string | null
          clinica_id: string | null
          id: string
          paciente_externo_id: string
          preferencia_profissional: string | null
          resumo_contextual: string | null
          risco_classificacao: string | null
          ultima_interacao: string | null
        }
        ComputedFields: never
        Insert: {
          bloqueio_ate?: string | null
          clinica_id?: string | null
          id?: string
          paciente_externo_id: string
          preferencia_profissional?: string | null
          resumo_contextual?: string | null
          risco_classificacao?: string | null
          ultima_interacao?: string | null
        }
        Update: {
          bloqueio_ate?: string | null
          clinica_id?: string | null
          id?: string
          paciente_externo_id?: string
          preferencia_profissional?: string | null
          resumo_contextual?: string | null
          risco_classificacao?: string | null
          ultima_interacao?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "memorias_ia_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      neuroacesso_horarios: {
        Row: {
          ativo: boolean
          criado_em: string
          fim: string
          id: string
          inicio: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          criado_em?: string
          fim: string
          id?: string
          inicio: string
        }
        Update: {
          ativo?: boolean
          criado_em?: string
          fim?: string
          id?: string
          inicio?: string
        }
        Relationships: []
      }
      neuroacesso_ia_jobs: {
        Row: {
          atualizado_em: string
          autor_id: string | null
          criado_em: string
          erro: string | null
          etapa: string
          hops: number
          id: string
          mensagem_id: string | null
          parcial: string
          pesquisa: string
          resposta_id: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          autor_id?: string | null
          criado_em?: string
          erro?: string | null
          etapa?: string
          hops?: number
          id?: string
          mensagem_id?: string | null
          parcial?: string
          pesquisa?: string
          resposta_id?: string | null
          status?: string
        }
        Update: {
          atualizado_em?: string
          autor_id?: string | null
          criado_em?: string
          erro?: string | null
          etapa?: string
          hops?: number
          id?: string
          mensagem_id?: string | null
          parcial?: string
          pesquisa?: string
          resposta_id?: string | null
          status?: string
        }
        Relationships: []
      }
      neuroacesso_ia_mensagens: {
        Row: {
          autor_id: string | null
          autor_nome: string | null
          conteudo: string
          criado_em: string
          ensinamento: boolean
          id: string
          resposta_id: string | null
          role: string
        }
        ComputedFields: never
        Insert: {
          autor_id?: string | null
          autor_nome?: string | null
          conteudo: string
          criado_em?: string
          ensinamento?: boolean
          id?: string
          resposta_id?: string | null
          role: string
        }
        Update: {
          autor_id?: string | null
          autor_nome?: string | null
          conteudo?: string
          criado_em?: string
          ensinamento?: boolean
          id?: string
          resposta_id?: string | null
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "neuroacesso_ia_mensagens_resposta_id_fkey"
            columns: ["resposta_id"]
            isOneToOne: false
            referencedRelation: "neuroacesso_respostas"
            referencedColumns: ["id"]
          },
        ]
      }
      neuroacesso_respostas: {
        Row: {
          anexos: NonNullable<Json>
          criado_em: string
          email: string | null
          id: string
          lido: boolean
          nome: string
          questionario: string
          respostas: NonNullable<Json>
          telefone: string | null
        }
        ComputedFields: never
        Insert: {
          anexos?: NonNullable<Json>
          criado_em?: string
          email?: string | null
          id?: string
          lido?: boolean
          nome: string
          questionario?: string
          respostas?: NonNullable<Json>
          telefone?: string | null
        }
        Update: {
          anexos?: NonNullable<Json>
          criado_em?: string
          email?: string | null
          id?: string
          lido?: boolean
          nome?: string
          questionario?: string
          respostas?: NonNullable<Json>
          telefone?: string | null
        }
        Relationships: []
      }
      neuroacesso_reunioes: {
        Row: {
          criado_em: string
          email: string
          horario_id: string
          id: string
          nome: string
          status: string
          telefone: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          email: string
          horario_id: string
          id?: string
          nome: string
          status?: string
          telefone: string
        }
        Update: {
          criado_em?: string
          email?: string
          horario_id?: string
          id?: string
          nome?: string
          status?: string
          telefone?: string
        }
        Relationships: [
          {
            foreignKeyName: "neuroacesso_reunioes_horario_id_fkey"
            columns: ["horario_id"]
            isOneToOne: false
            referencedRelation: "neuroacesso_horarios"
            referencedColumns: ["id"]
          },
        ]
      }
      pacientes: {
        Row: {
          atualizado_em: string
          bairro: string | null
          cep: string | null
          cidade: string | null
          clinica_id: string | null
          complemento: string | null
          cpf: string | null
          criado_em: string
          data_nascimento: string | null
          email: string | null
          estado: string | null
          externo_id: string
          id: string
          logradouro: string | null
          nome: string | null
          numero: string | null
          observacoes: string | null
          responsavel_bairro: string | null
          responsavel_cep: string | null
          responsavel_cidade: string | null
          responsavel_complemento: string | null
          responsavel_cpf: string | null
          responsavel_data_nascimento: string | null
          responsavel_email: string | null
          responsavel_endereco_mesmo: boolean
          responsavel_estado: string | null
          responsavel_logradouro: string | null
          responsavel_nome: string | null
          responsavel_numero: string | null
          responsavel_parentesco: string | null
          responsavel_telefone: string | null
          telefone: string | null
          tipo: string
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          clinica_id?: string | null
          complemento?: string | null
          cpf?: string | null
          criado_em?: string
          data_nascimento?: string | null
          email?: string | null
          estado?: string | null
          externo_id?: string
          id?: string
          logradouro?: string | null
          nome?: string | null
          numero?: string | null
          observacoes?: string | null
          responsavel_bairro?: string | null
          responsavel_cep?: string | null
          responsavel_cidade?: string | null
          responsavel_complemento?: string | null
          responsavel_cpf?: string | null
          responsavel_data_nascimento?: string | null
          responsavel_email?: string | null
          responsavel_endereco_mesmo?: boolean
          responsavel_estado?: string | null
          responsavel_logradouro?: string | null
          responsavel_nome?: string | null
          responsavel_numero?: string | null
          responsavel_parentesco?: string | null
          responsavel_telefone?: string | null
          telefone?: string | null
          tipo?: string
        }
        Update: {
          atualizado_em?: string
          bairro?: string | null
          cep?: string | null
          cidade?: string | null
          clinica_id?: string | null
          complemento?: string | null
          cpf?: string | null
          criado_em?: string
          data_nascimento?: string | null
          email?: string | null
          estado?: string | null
          externo_id?: string
          id?: string
          logradouro?: string | null
          nome?: string | null
          numero?: string | null
          observacoes?: string | null
          responsavel_bairro?: string | null
          responsavel_cep?: string | null
          responsavel_cidade?: string | null
          responsavel_complemento?: string | null
          responsavel_cpf?: string | null
          responsavel_data_nascimento?: string | null
          responsavel_email?: string | null
          responsavel_endereco_mesmo?: boolean
          responsavel_estado?: string | null
          responsavel_logradouro?: string | null
          responsavel_nome?: string | null
          responsavel_numero?: string | null
          responsavel_parentesco?: string | null
          responsavel_telefone?: string | null
          telefone?: string | null
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "pacientes_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      pipeline_colunas: {
        Row: {
          chave: string
          cor: string
          criado_em: string
          id: string
          nome: string
          ordem: number
          pipeline_id: string
        }
        ComputedFields: never
        Insert: {
          chave: string
          cor?: string
          criado_em?: string
          id?: string
          nome: string
          ordem?: number
          pipeline_id?: string
        }
        Update: {
          chave?: string
          cor?: string
          criado_em?: string
          id?: string
          nome?: string
          ordem?: number
          pipeline_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pipeline_colunas_pipeline_id_fkey"
            columns: ["pipeline_id"]
            isOneToOne: false
            referencedRelation: "pipelines"
            referencedColumns: ["id"]
          },
        ]
      }
      pipelines: {
        Row: {
          criado_em: string
          id: string
          nome: string
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          id?: string
          nome: string
        }
        Update: {
          criado_em?: string
          id?: string
          nome?: string
        }
        Relationships: []
      }
      precificacao_ia: {
        Row: {
          clinica_id: string | null
          criado_em: string
          id: string
          justificativa: string | null
          preco_atual: number | null
          preco_sugerido: number | null
          procedimento: string
        }
        ComputedFields: never
        Insert: {
          clinica_id?: string | null
          criado_em?: string
          id?: string
          justificativa?: string | null
          preco_atual?: number | null
          preco_sugerido?: number | null
          procedimento: string
        }
        Update: {
          clinica_id?: string | null
          criado_em?: string
          id?: string
          justificativa?: string | null
          preco_atual?: number | null
          preco_sugerido?: number | null
          procedimento?: string
        }
        Relationships: [
          {
            foreignKeyName: "precificacao_ia_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      previsao_demanda: {
        Row: {
          clinica_id: string | null
          criado_em: string
          id: string
          periodo: string
          previsao: Json | null
        }
        ComputedFields: never
        Insert: {
          clinica_id?: string | null
          criado_em?: string
          id?: string
          periodo: string
          previsao?: Json | null
        }
        Update: {
          clinica_id?: string | null
          criado_em?: string
          id?: string
          periodo?: string
          previsao?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "previsao_demanda_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          ativo: boolean
          criado_em: string
          email: string
          id: string
          nome: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          criado_em?: string
          email?: string
          id?: string
          nome?: string
          user_id: string
        }
        Update: {
          ativo?: boolean
          criado_em?: string
          email?: string
          id?: string
          nome?: string
          user_id?: string
        }
        Relationships: []
      }
      prontuario_anexos: {
        Row: {
          criado_em: string
          id: string
          mime: string | null
          nome: string
          paciente_id: string
          path: string
          registro_id: string | null
          tamanho: number | null
        }
        ComputedFields: never
        Insert: {
          criado_em?: string
          id?: string
          mime?: string | null
          nome: string
          paciente_id: string
          path: string
          registro_id?: string | null
          tamanho?: number | null
        }
        Update: {
          criado_em?: string
          id?: string
          mime?: string | null
          nome?: string
          paciente_id?: string
          path?: string
          registro_id?: string | null
          tamanho?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "prontuario_anexos_paciente_id_fkey"
            columns: ["paciente_id"]
            isOneToOne: false
            referencedRelation: "pacientes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prontuario_anexos_registro_id_fkey"
            columns: ["registro_id"]
            isOneToOne: false
            referencedRelation: "prontuario_registros"
            referencedColumns: ["id"]
          },
        ]
      }
      prontuario_registros: {
        Row: {
          atualizado_em: string
          audio_path: string | null
          autor_id: string | null
          autor_nome: string | null
          conteudo: string
          criado_em: string
          id: string
          paciente_id: string
          tipo: string
          titulo: string | null
        }
        ComputedFields: never
        Insert: {
          atualizado_em?: string
          audio_path?: string | null
          autor_id?: string | null
          autor_nome?: string | null
          conteudo?: string
          criado_em?: string
          id?: string
          paciente_id: string
          tipo?: string
          titulo?: string | null
        }
        Update: {
          atualizado_em?: string
          audio_path?: string | null
          autor_id?: string | null
          autor_nome?: string | null
          conteudo?: string
          criado_em?: string
          id?: string
          paciente_id?: string
          tipo?: string
          titulo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "prontuario_registros_paciente_id_fkey"
            columns: ["paciente_id"]
            isOneToOne: false
            referencedRelation: "pacientes"
            referencedColumns: ["id"]
          },
        ]
      }
      relatorio_executivo_ia: {
        Row: {
          clinica_id: string | null
          criado_em: string
          id: string
          impacto_estimado: string | null
          prioridade_principal: string
          resumo: string
        }
        ComputedFields: never
        Insert: {
          clinica_id?: string | null
          criado_em?: string
          id?: string
          impacto_estimado?: string | null
          prioridade_principal: string
          resumo: string
        }
        Update: {
          clinica_id?: string | null
          criado_em?: string
          id?: string
          impacto_estimado?: string | null
          prioridade_principal?: string
          resumo?: string
        }
        Relationships: [
          {
            foreignKeyName: "relatorio_executivo_ia_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      relatorios_triagem: {
        Row: {
          cpf: string | null
          criado_em: string
          dados_completos: Json | null
          email: string | null
          historico_saude: string | null
          id: string
          lead_id: string | null
          medicamentos_atuais: string | null
          nome: string | null
          objetivo: string | null
          processado: boolean
          sintomas: string | null
          status: string
          telefone: string | null
        }
        ComputedFields: never
        Insert: {
          cpf?: string | null
          criado_em?: string
          dados_completos?: Json | null
          email?: string | null
          historico_saude?: string | null
          id?: string
          lead_id?: string | null
          medicamentos_atuais?: string | null
          nome?: string | null
          objetivo?: string | null
          processado?: boolean
          sintomas?: string | null
          status?: string
          telefone?: string | null
        }
        Update: {
          cpf?: string | null
          criado_em?: string
          dados_completos?: Json | null
          email?: string | null
          historico_saude?: string | null
          id?: string
          lead_id?: string | null
          medicamentos_atuais?: string | null
          nome?: string | null
          objetivo?: string | null
          processado?: boolean
          sintomas?: string | null
          status?: string
          telefone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "relatorios_triagem_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      score_reativacao: {
        Row: {
          clinica_id: string | null
          criado_em: string
          fatores: Json | null
          id: string
          paciente_externo_id: string
          score: number
        }
        ComputedFields: never
        Insert: {
          clinica_id?: string | null
          criado_em?: string
          fatores?: Json | null
          id?: string
          paciente_externo_id: string
          score?: number
        }
        Update: {
          clinica_id?: string | null
          criado_em?: string
          fatores?: Json | null
          id?: string
          paciente_externo_id?: string
          score?: number
        }
        Relationships: [
          {
            foreignKeyName: "score_reativacao_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      transcricoes_ligacoes: {
        Row: {
          call_sid: string | null
          clinica_id: string | null
          criado_em: string
          id: string
          paciente_externo_id: string | null
          resultado: string | null
          transcricao: string | null
        }
        ComputedFields: never
        Insert: {
          call_sid?: string | null
          clinica_id?: string | null
          criado_em?: string
          id?: string
          paciente_externo_id?: string | null
          resultado?: string | null
          transcricao?: string | null
        }
        Update: {
          call_sid?: string | null
          clinica_id?: string | null
          criado_em?: string
          id?: string
          paciente_externo_id?: string | null
          resultado?: string | null
          transcricao?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "transcricoes_ligacoes_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      treinamento_ia: {
        Row: {
          anexo_conteudo_extraido: string | null
          anexo_nome: string | null
          anexo_tipo: string | null
          anexo_url: string | null
          ativo: boolean
          atualizado_em: string
          canal: string
          categoria: string
          criado_em: string
          criado_por: string | null
          id: string
          instrucao: string
          titulo: string
        }
        ComputedFields: never
        Insert: {
          anexo_conteudo_extraido?: string | null
          anexo_nome?: string | null
          anexo_tipo?: string | null
          anexo_url?: string | null
          ativo?: boolean
          atualizado_em?: string
          canal?: string
          categoria?: string
          criado_em?: string
          criado_por?: string | null
          id?: string
          instrucao: string
          titulo: string
        }
        Update: {
          anexo_conteudo_extraido?: string | null
          anexo_nome?: string | null
          anexo_tipo?: string | null
          anexo_url?: string | null
          ativo?: boolean
          atualizado_em?: string
          canal?: string
          categoria?: string
          criado_em?: string
          criado_por?: string | null
          id?: string
          instrucao?: string
          titulo?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      uso_mensal_clinica: {
        Row: {
          clinica_id: string
          criado_em: string
          id: string
          ligacoes_realizadas: number
          mensagens_whatsapp_usadas: number
          mes_referencia: string
        }
        ComputedFields: never
        Insert: {
          clinica_id: string
          criado_em?: string
          id?: string
          ligacoes_realizadas?: number
          mensagens_whatsapp_usadas?: number
          mes_referencia: string
        }
        Update: {
          clinica_id?: string
          criado_em?: string
          id?: string
          ligacoes_realizadas?: number
          mensagens_whatsapp_usadas?: number
          mes_referencia?: string
        }
        Relationships: [
          {
            foreignKeyName: "uso_mensal_clinica_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      vendedoras: {
        Row: {
          ativo: boolean
          clinica_id: string | null
          criado_em: string
          id: string
          nome: string
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          clinica_id?: string | null
          criado_em?: string
          id?: string
          nome: string
        }
        Update: {
          ativo?: boolean
          clinica_id?: string | null
          criado_em?: string
          id?: string
          nome?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendedoras_clinica_id_fkey"
            columns: ["clinica_id"]
            isOneToOne: false
            referencedRelation: "clinicas"
            referencedColumns: ["id"]
          },
        ]
      }
      voice_memory: {
        Row: {
          call_sid: string | null
          created_at: string
          id: string
          message: string
          phone_number: string
          role: string
        }
        ComputedFields: never
        Insert: {
          call_sid?: string | null
          created_at?: string
          id?: string
          message: string
          phone_number: string
          role: string
        }
        Update: {
          call_sid?: string | null
          created_at?: string
          id?: string
          message?: string
          phone_number?: string
          role?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      armar_avisos_espera: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      captacao_registrar: {
        Args: {
          p_chave: string
          p_existente?: string
          p_nome: string
          p_oferta: string
          p_origem: Json
          p_request: string
          p_telefone: string
          p_variacoes: string[]
        }
        Returns: string
      }
      desarmar_avisos_espera: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_equipe: { Args: { _user_id: string }; Returns: boolean }
      limpar_locks_antigos: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      neuroacesso_agendar: {
        Args: {
          p_email: string
          p_horario_id: string
          p_nome: string
          p_telefone: string
        }
        Returns: string
      }
      neuroacesso_disponibilidade: {
        Args: Record<PropertyKey, never>
        Returns: {
          fim: string
          id: string
          inicio: string
        }[]
      }
      neuroacesso_horario_permitido: {
        Args: { p_fim: string; p_inicio: string }
        Returns: boolean
      }
      neuroacesso_renovar_horarios: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      reservar_avisos_espera: {
        Args: Record<PropertyKey, never>
        Returns: {
          destino: string
          episodio: string
          estado: string
          inicio_espera: string
          telefone: string
          ultima_recebida: string
        }[]
        SetofOptions: {
          from: "*"
          to: "avisos_espera_atendimento"
          isOneToOne: false
          isSetofReturn: true
        }
      }
    }
    Enums: {
      app_role: "admin" | "supervisao" | "analista" | "auxiliar"
      plano_clinica: "growth" | "performance" | "elite"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "supervisao", "analista", "auxiliar"],
      plano_clinica: ["growth", "performance", "elite"],
    },
  },
} as const
