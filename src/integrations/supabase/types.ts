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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      activity_log: {
        Row: {
          action: string
          after: Json | null
          amount: number | null
          before: Json | null
          changed_fields: string[]
          company_id: string
          created_at: string
          entity_id: string
          entity_type: string
          id: string
          metadata: NonNullable<Json>
          money_direction: string | null
          outcome: string
          request_id: string | null
          source: string
          summary: string
          user_id: string
          user_name: string
        }
        ComputedFields: never
        Insert: {
          action: string
          after?: Json | null
          amount?: number | null
          before?: Json | null
          changed_fields?: string[]
          company_id: string
          created_at?: string
          entity_id: string
          entity_type: string
          id?: string
          metadata?: NonNullable<Json>
          money_direction?: string | null
          outcome?: string
          request_id?: string | null
          source?: string
          summary: string
          user_id: string
          user_name?: string
        }
        Update: {
          action?: string
          after?: Json | null
          amount?: number | null
          before?: Json | null
          changed_fields?: string[]
          company_id?: string
          created_at?: string
          entity_id?: string
          entity_type?: string
          id?: string
          metadata?: NonNullable<Json>
          money_direction?: string | null
          outcome?: string
          request_id?: string | null
          source?: string
          summary?: string
          user_id?: string
          user_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_log_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      claim_lines: {
        Row: {
          base_quantity: number | null
          claim_id: string
          conversion_factor: number | null
          created_at: string
          entered_quantity: number | null
          entered_unit: string | null
          id: string
          invoice_line_id: string | null
          line_total: number
          product_id: string
          product_name: string
          product_unit_id: string | null
          quantity: number
          return_kind: string | null
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          base_quantity?: number | null
          claim_id: string
          conversion_factor?: number | null
          created_at?: string
          entered_quantity?: number | null
          entered_unit?: string | null
          id?: string
          invoice_line_id?: string | null
          line_total?: number
          product_id: string
          product_name?: string
          product_unit_id?: string | null
          quantity?: number
          return_kind?: string | null
          unit_price?: number
        }
        Update: {
          base_quantity?: number | null
          claim_id?: string
          conversion_factor?: number | null
          created_at?: string
          entered_quantity?: number | null
          entered_unit?: string | null
          id?: string
          invoice_line_id?: string | null
          line_total?: number
          product_id?: string
          product_name?: string
          product_unit_id?: string | null
          quantity?: number
          return_kind?: string | null
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "claim_lines_claim_id_fkey"
            columns: ["claim_id"]
            isOneToOne: false
            referencedRelation: "claims"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "claim_lines_invoice_line_id_fkey"
            columns: ["invoice_line_id"]
            isOneToOne: false
            referencedRelation: "invoice_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "claim_lines_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "claim_lines_product_unit_id_fkey"
            columns: ["product_unit_id"]
            isOneToOne: false
            referencedRelation: "product_units"
            referencedColumns: ["id"]
          },
        ]
      }
      claims: {
        Row: {
          claim_type: string
          company_id: string
          created_at: string
          distributor_id: string
          distributor_name: string
          id: string
          idempotency_key: string | null
          order_id: string
          order_number: string
          reason: string
          resolution_notes: string
          resolved_at: string | null
          restore_stock: boolean
          status: string
          total_claim_value: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          claim_type?: string
          company_id: string
          created_at?: string
          distributor_id: string
          distributor_name?: string
          id?: string
          idempotency_key?: string | null
          order_id: string
          order_number?: string
          reason?: string
          resolution_notes?: string
          resolved_at?: string | null
          restore_stock?: boolean
          status?: string
          total_claim_value?: number
          updated_at?: string
        }
        Update: {
          claim_type?: string
          company_id?: string
          created_at?: string
          distributor_id?: string
          distributor_name?: string
          id?: string
          idempotency_key?: string | null
          order_id?: string
          order_number?: string
          reason?: string
          resolution_notes?: string
          resolved_at?: string | null
          restore_stock?: boolean
          status?: string
          total_claim_value?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "claims_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "claims_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "dealer_aging"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "claims_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "dealer_balances"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "claims_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "claims_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "order_aging"
            referencedColumns: ["order_id"]
          },
          {
            foreignKeyName: "claims_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      command_saved_views: {
        Row: {
          company_id: string
          created_at: string
          id: string
          is_pinned: boolean
          name: string
          params: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          id?: string
          is_pinned?: boolean
          name: string
          params?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          company_id?: string
          created_at?: string
          id?: string
          is_pinned?: boolean
          name?: string
          params?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      companies: {
        Row: {
          address: string
          bank_account: string
          bank_account_name: string
          bank_ifsc: string
          bank_name: string
          created_at: string
          default_gst_rate: number
          email: string
          gst_price_basis: string
          gstin: string
          id: string
          intel_settings: NonNullable<Json>
          invoice_prefix: string
          logo_url: string
          master_owner_user_id: string | null
          name: string
          next_invoice_sequence: number
          next_order_sequence: number
          order_prefix: string
          pan: string
          phone: string
          state_code: string
          trial_ends_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string
          bank_account?: string
          bank_account_name?: string
          bank_ifsc?: string
          bank_name?: string
          created_at?: string
          default_gst_rate?: number
          email?: string
          gst_price_basis?: string
          gstin?: string
          id?: string
          intel_settings?: NonNullable<Json>
          invoice_prefix?: string
          logo_url?: string
          master_owner_user_id?: string | null
          name: string
          next_invoice_sequence?: number
          next_order_sequence?: number
          order_prefix?: string
          pan?: string
          phone?: string
          state_code?: string
          trial_ends_at?: string | null
          updated_at?: string
        }
        Update: {
          address?: string
          bank_account?: string
          bank_account_name?: string
          bank_ifsc?: string
          bank_name?: string
          created_at?: string
          default_gst_rate?: number
          email?: string
          gst_price_basis?: string
          gstin?: string
          id?: string
          intel_settings?: NonNullable<Json>
          invoice_prefix?: string
          logo_url?: string
          master_owner_user_id?: string | null
          name?: string
          next_invoice_sequence?: number
          next_order_sequence?: number
          order_prefix?: string
          pan?: string
          phone?: string
          state_code?: string
          trial_ends_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      credit_note_lines: {
        Row: {
          base_quantity: number | null
          cgst_amount: number
          conversion_factor: number | null
          created_at: string
          credit_note_id: string
          entered_quantity: number | null
          entered_unit: string | null
          gst_rate: number
          hsn_code: string
          id: string
          igst_amount: number
          invoice_line_id: string | null
          line_total: number
          product_id: string | null
          product_name: string
          product_unit_id: string | null
          quantity: number
          restocked_quantity: number
          sgst_amount: number
          taxable_value: number
          unit: string
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          base_quantity?: number | null
          cgst_amount?: number
          conversion_factor?: number | null
          created_at?: string
          credit_note_id: string
          entered_quantity?: number | null
          entered_unit?: string | null
          gst_rate?: number
          hsn_code?: string
          id?: string
          igst_amount?: number
          invoice_line_id?: string | null
          line_total?: number
          product_id?: string | null
          product_name: string
          product_unit_id?: string | null
          quantity: number
          restocked_quantity?: number
          sgst_amount?: number
          taxable_value?: number
          unit?: string
          unit_price?: number
        }
        Update: {
          base_quantity?: number | null
          cgst_amount?: number
          conversion_factor?: number | null
          created_at?: string
          credit_note_id?: string
          entered_quantity?: number | null
          entered_unit?: string | null
          gst_rate?: number
          hsn_code?: string
          id?: string
          igst_amount?: number
          invoice_line_id?: string | null
          line_total?: number
          product_id?: string | null
          product_name?: string
          product_unit_id?: string | null
          quantity?: number
          restocked_quantity?: number
          sgst_amount?: number
          taxable_value?: number
          unit?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "credit_note_lines_credit_note_id_fkey"
            columns: ["credit_note_id"]
            isOneToOne: false
            referencedRelation: "credit_notes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credit_note_lines_invoice_line_id_fkey"
            columns: ["invoice_line_id"]
            isOneToOne: false
            referencedRelation: "invoice_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credit_note_lines_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credit_note_lines_product_unit_id_fkey"
            columns: ["product_unit_id"]
            isOneToOne: false
            referencedRelation: "product_units"
            referencedColumns: ["id"]
          },
        ]
      }
      credit_notes: {
        Row: {
          amount_in_words: string
          cgst_amount: number
          company_id: string
          created_at: string
          credit_note_number: string
          distributor_id: string
          fy: string
          grand_total: number
          id: string
          idempotency_key: string | null
          igst_amount: number
          invoice_id: string
          note_date: string
          order_id: string | null
          posted_at: string
          posted_by: string | null
          reason: string
          round_off: number
          sgst_amount: number
          subtotal: number
          total_tax: number
        }
        ComputedFields: never
        Insert: {
          amount_in_words?: string
          cgst_amount?: number
          company_id: string
          created_at?: string
          credit_note_number: string
          distributor_id: string
          fy?: string
          grand_total?: number
          id?: string
          idempotency_key?: string | null
          igst_amount?: number
          invoice_id: string
          note_date?: string
          order_id?: string | null
          posted_at?: string
          posted_by?: string | null
          reason?: string
          round_off?: number
          sgst_amount?: number
          subtotal?: number
          total_tax?: number
        }
        Update: {
          amount_in_words?: string
          cgst_amount?: number
          company_id?: string
          created_at?: string
          credit_note_number?: string
          distributor_id?: string
          fy?: string
          grand_total?: number
          id?: string
          idempotency_key?: string | null
          igst_amount?: number
          invoice_id?: string
          note_date?: string
          order_id?: string | null
          posted_at?: string
          posted_by?: string | null
          reason?: string
          round_off?: number
          sgst_amount?: number
          subtotal?: number
          total_tax?: number
        }
        Relationships: [
          {
            foreignKeyName: "credit_notes_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credit_notes_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "dealer_aging"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "credit_notes_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "dealer_balances"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "credit_notes_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credit_notes_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoice_balances"
            referencedColumns: ["invoice_id"]
          },
          {
            foreignKeyName: "credit_notes_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "credit_notes_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "order_aging"
            referencedColumns: ["order_id"]
          },
          {
            foreignKeyName: "credit_notes_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_aging_state: {
        Row: {
          company_id: string
          distributor_id: string
          id: string
          last_checked_at: string
          last_worst_bucket: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          distributor_id: string
          id?: string
          last_checked_at?: string
          last_worst_bucket?: string | null
        }
        Update: {
          company_id?: string
          distributor_id?: string
          id?: string
          last_checked_at?: string
          last_worst_bucket?: string | null
        }
        Relationships: []
      }
      distributors: {
        Row: {
          acquired_by_salesperson_id: string | null
          acquisition_date: string | null
          address: string
          assigned_salesperson_id: string | null
          bank_account: string
          bank_account_name: string
          bank_ifsc: string
          bank_name: string
          company_id: string
          contact: string
          created_at: string
          credit_days: number | null
          credit_limit: number
          credit_mode: string
          email: string
          gstin: string
          id: string
          location: string
          name: string
          outstanding_amount: number
          pan: string
          state_code: string
          total_orders: number
          total_value: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acquired_by_salesperson_id?: string | null
          acquisition_date?: string | null
          address?: string
          assigned_salesperson_id?: string | null
          bank_account?: string
          bank_account_name?: string
          bank_ifsc?: string
          bank_name?: string
          company_id: string
          contact?: string
          created_at?: string
          credit_days?: number | null
          credit_limit?: number
          credit_mode?: string
          email?: string
          gstin?: string
          id?: string
          location?: string
          name: string
          outstanding_amount?: number
          pan?: string
          state_code?: string
          total_orders?: number
          total_value?: number
          updated_at?: string
        }
        Update: {
          acquired_by_salesperson_id?: string | null
          acquisition_date?: string | null
          address?: string
          assigned_salesperson_id?: string | null
          bank_account?: string
          bank_account_name?: string
          bank_ifsc?: string
          bank_name?: string
          company_id?: string
          contact?: string
          created_at?: string
          credit_days?: number | null
          credit_limit?: number
          credit_mode?: string
          email?: string
          gstin?: string
          id?: string
          location?: string
          name?: string
          outstanding_amount?: number
          pan?: string
          state_code?: string
          total_orders?: number
          total_value?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "distributors_acquired_by_salesperson_id_fkey"
            columns: ["acquired_by_salesperson_id"]
            isOneToOne: false
            referencedRelation: "salespersons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "distributors_assigned_salesperson_id_fkey"
            columns: ["assigned_salesperson_id"]
            isOneToOne: false
            referencedRelation: "salespersons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "distributors_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      document_sequences: {
        Row: {
          company_id: string
          created_at: string
          doc_type: string
          fy: string
          id: string
          next_seq: number
          prefix: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          doc_type: string
          fy: string
          id?: string
          next_seq?: number
          prefix?: string
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          doc_type?: string
          fy?: string
          id?: string
          next_seq?: number
          prefix?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "document_sequences_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      error_log: {
        Row: {
          company_id: string | null
          context: NonNullable<Json>
          created_at: string
          id: string
          message: string
          resolved: boolean
          severity: string
          source: string
          stack: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          context?: NonNullable<Json>
          created_at?: string
          id?: string
          message?: string
          resolved?: boolean
          severity?: string
          source: string
          stack?: string
          user_id?: string | null
        }
        Update: {
          company_id?: string | null
          context?: NonNullable<Json>
          created_at?: string
          id?: string
          message?: string
          resolved?: boolean
          severity?: string
          source?: string
          stack?: string
          user_id?: string | null
        }
        Relationships: []
      }
      export_log: {
        Row: {
          company_id: string
          created_at: string
          document_ids: string[]
          format: string
          id: string
          params: NonNullable<Json>
          report_id: string
          row_count: number
          user_id: string
          user_name: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          document_ids?: string[]
          format: string
          id?: string
          params?: NonNullable<Json>
          report_id: string
          row_count?: number
          user_id?: string
          user_name?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          document_ids?: string[]
          format?: string
          id?: string
          params?: NonNullable<Json>
          report_id?: string
          row_count?: number
          user_id?: string
          user_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "export_log_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      godowns: {
        Row: {
          address: string
          company_id: string
          created_at: string
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string
          company_id: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          address?: string
          company_id?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "godowns_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      intel_actions: {
        Row: {
          company_id: string
          created_at: string
          created_by: string
          id: string
          kind: string
          promised_amount: number | null
          state: string
          subject_id: string
          until_date: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          created_by?: string
          id?: string
          kind: string
          promised_amount?: number | null
          state: string
          subject_id: string
          until_date?: string | null
        }
        Update: {
          company_id?: string
          created_at?: string
          created_by?: string
          id?: string
          kind?: string
          promised_amount?: number | null
          state?: string
          subject_id?: string
          until_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "intel_actions_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_lines: {
        Row: {
          cgst_amount: number
          created_at: string
          discount_amount: number
          gross_amount: number | null
          gst_rate: number | null
          hsn_code: string
          id: string
          igst_amount: number
          invoice_id: string
          line_total: number | null
          product_id: string | null
          product_name: string
          quantity: number
          sgst_amount: number
          taxable_value: number
          unit: string
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          cgst_amount?: number
          created_at?: string
          discount_amount?: number
          gross_amount?: number | null
          gst_rate?: number | null
          hsn_code?: string
          id?: string
          igst_amount?: number
          invoice_id: string
          line_total?: number | null
          product_id?: string | null
          product_name?: string
          quantity?: number
          sgst_amount?: number
          taxable_value?: number
          unit?: string
          unit_price?: number
        }
        Update: {
          cgst_amount?: number
          created_at?: string
          discount_amount?: number
          gross_amount?: number | null
          gst_rate?: number | null
          hsn_code?: string
          id?: string
          igst_amount?: number
          invoice_id?: string
          line_total?: number | null
          product_id?: string | null
          product_name?: string
          quantity?: number
          sgst_amount?: number
          taxable_value?: number
          unit?: string
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoice_lines_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoice_balances"
            referencedColumns: ["invoice_id"]
          },
          {
            foreignKeyName: "invoice_lines_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_payments: {
        Row: {
          amount: number
          company_id: string
          created_at: string
          distributor_id: string
          extra_kind: string
          id: string
          idempotency_key: string | null
          invoice_id: string | null
          mode: Database["public"]["Enums"]["payment_mode"]
          note: string
          order_id: string | null
          paid_on: string
          parent_payment_id: string | null
          posted_at: string
          posted_by: string | null
          reference: string
          refunded_at: string | null
          refunded_by: string | null
          status: string
          void_reason: string
          voided_at: string | null
          voided_by: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          company_id: string
          created_at?: string
          distributor_id: string
          extra_kind?: string
          id?: string
          idempotency_key?: string | null
          invoice_id?: string | null
          mode: Database["public"]["Enums"]["payment_mode"]
          note?: string
          order_id?: string | null
          paid_on?: string
          parent_payment_id?: string | null
          posted_at?: string
          posted_by?: string | null
          reference?: string
          refunded_at?: string | null
          refunded_by?: string | null
          status?: string
          void_reason?: string
          voided_at?: string | null
          voided_by?: string | null
        }
        Update: {
          amount?: number
          company_id?: string
          created_at?: string
          distributor_id?: string
          extra_kind?: string
          id?: string
          idempotency_key?: string | null
          invoice_id?: string | null
          mode?: Database["public"]["Enums"]["payment_mode"]
          note?: string
          order_id?: string | null
          paid_on?: string
          parent_payment_id?: string | null
          posted_at?: string
          posted_by?: string | null
          reference?: string
          refunded_at?: string | null
          refunded_by?: string | null
          status?: string
          void_reason?: string
          voided_at?: string | null
          voided_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoice_payments_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_payments_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "dealer_aging"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "invoice_payments_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "dealer_balances"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "invoice_payments_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoice_balances"
            referencedColumns: ["invoice_id"]
          },
          {
            foreignKeyName: "invoice_payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_payments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "order_aging"
            referencedColumns: ["order_id"]
          },
          {
            foreignKeyName: "invoice_payments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_payments_parent_payment_id_fkey"
            columns: ["parent_payment_id"]
            isOneToOne: false
            referencedRelation: "invoice_payments"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          amount_in_words: string
          buyer_address: string
          buyer_gstin: string
          buyer_name: string
          buyer_state_code: string
          cgst_amount: number
          company_id: string
          created_at: string
          doc_type: string
          driver_name: string
          fy: string
          grand_total: number
          gst_rate: number
          id: string
          igst_amount: number
          invoice_date: string
          invoice_number: string
          notes: string
          place_of_supply_state_code: string
          posted_at: string | null
          posted_by: string | null
          round_off: number
          seller_address: string
          seller_bank_account: string
          seller_bank_account_name: string
          seller_bank_ifsc: string
          seller_bank_name: string
          seller_email: string
          seller_gstin: string
          seller_logo_url: string
          seller_name: string
          seller_pan: string
          seller_phone: string
          seller_state_code: string
          sgst_amount: number
          source_order_id: string | null
          status: string
          subtotal: number
          supply_type: string
          total_tax: number
          updated_at: string
          vehicle: string
        }
        ComputedFields: never
        Insert: {
          amount_in_words?: string
          buyer_address?: string
          buyer_gstin?: string
          buyer_name?: string
          buyer_state_code?: string
          cgst_amount?: number
          company_id: string
          created_at?: string
          doc_type?: string
          driver_name?: string
          fy?: string
          grand_total?: number
          gst_rate?: number
          id?: string
          igst_amount?: number
          invoice_date?: string
          invoice_number: string
          notes?: string
          place_of_supply_state_code?: string
          posted_at?: string | null
          posted_by?: string | null
          round_off?: number
          seller_address?: string
          seller_bank_account?: string
          seller_bank_account_name?: string
          seller_bank_ifsc?: string
          seller_bank_name?: string
          seller_email?: string
          seller_gstin?: string
          seller_logo_url?: string
          seller_name?: string
          seller_pan?: string
          seller_phone?: string
          seller_state_code?: string
          sgst_amount?: number
          source_order_id?: string | null
          status?: string
          subtotal?: number
          supply_type?: string
          total_tax?: number
          updated_at?: string
          vehicle?: string
        }
        Update: {
          amount_in_words?: string
          buyer_address?: string
          buyer_gstin?: string
          buyer_name?: string
          buyer_state_code?: string
          cgst_amount?: number
          company_id?: string
          created_at?: string
          doc_type?: string
          driver_name?: string
          fy?: string
          grand_total?: number
          gst_rate?: number
          id?: string
          igst_amount?: number
          invoice_date?: string
          invoice_number?: string
          notes?: string
          place_of_supply_state_code?: string
          posted_at?: string | null
          posted_by?: string | null
          round_off?: number
          seller_address?: string
          seller_bank_account?: string
          seller_bank_account_name?: string
          seller_bank_ifsc?: string
          seller_bank_name?: string
          seller_email?: string
          seller_gstin?: string
          seller_logo_url?: string
          seller_name?: string
          seller_pan?: string
          seller_phone?: string
          seller_state_code?: string
          sgst_amount?: number
          source_order_id?: string | null
          status?: string
          subtotal?: number
          supply_type?: string
          total_tax?: number
          updated_at?: string
          vehicle?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_source_order_id_fkey"
            columns: ["source_order_id"]
            isOneToOne: false
            referencedRelation: "order_aging"
            referencedColumns: ["order_id"]
          },
          {
            foreignKeyName: "invoices_source_order_id_fkey"
            columns: ["source_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          activity_id: string | null
          company_id: string
          created_at: string
          group_key: string
          id: string
          link: string
          message: string
          priority: string
          read: boolean
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_id?: string | null
          company_id: string
          created_at?: string
          group_key?: string
          id?: string
          link?: string
          message: string
          priority?: string
          read?: boolean
          title: string
          type?: string
          user_id: string
        }
        Update: {
          activity_id?: string | null
          company_id?: string
          created_at?: string
          group_key?: string
          id?: string
          link?: string
          message?: string
          priority?: string
          read?: boolean
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      order_lines: {
        Row: {
          booked_quantity: number | null
          cancelled_short_quantity: number
          cgst_amount: number
          created_at: string
          discount_amount: number
          free_quantity: number
          gross_amount: number | null
          gst_rate: number | null
          id: string
          igst_amount: number
          is_free: boolean
          line_total: number
          loaded_quantity: number | null
          order_id: string
          price_basis: string
          product_id: string
          product_name: string
          quantity: number
          scheme_id: string | null
          scheme_snapshot: NonNullable<Json>
          sgst_amount: number
          taxable_amount: number | null
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          booked_quantity?: number | null
          cancelled_short_quantity?: number
          cgst_amount?: number
          created_at?: string
          discount_amount?: number
          free_quantity?: number
          gross_amount?: number | null
          gst_rate?: number | null
          id?: string
          igst_amount?: number
          is_free?: boolean
          line_total: number
          loaded_quantity?: number | null
          order_id: string
          price_basis?: string
          product_id: string
          product_name: string
          quantity: number
          scheme_id?: string | null
          scheme_snapshot?: NonNullable<Json>
          sgst_amount?: number
          taxable_amount?: number | null
          unit_price: number
        }
        Update: {
          booked_quantity?: number | null
          cancelled_short_quantity?: number
          cgst_amount?: number
          created_at?: string
          discount_amount?: number
          free_quantity?: number
          gross_amount?: number | null
          gst_rate?: number | null
          id?: string
          igst_amount?: number
          is_free?: boolean
          line_total?: number
          loaded_quantity?: number | null
          order_id?: string
          price_basis?: string
          product_id?: string
          product_name?: string
          quantity?: number
          scheme_id?: string | null
          scheme_snapshot?: NonNullable<Json>
          sgst_amount?: number
          taxable_amount?: number | null
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_lines_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "order_aging"
            referencedColumns: ["order_id"]
          },
          {
            foreignKeyName: "order_lines_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_lines_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_lines_scheme_id_fkey"
            columns: ["scheme_id"]
            isOneToOne: false
            referencedRelation: "schemes"
            referencedColumns: ["id"]
          },
        ]
      }
      order_schemes: {
        Row: {
          created_at: string
          id: string
          order_id: string
          savings: number
          scheme_id: string | null
          scheme_label: string
          scheme_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_id: string
          savings?: number
          scheme_id?: string | null
          scheme_label?: string
          scheme_name: string
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
          savings?: number
          scheme_id?: string | null
          scheme_label?: string
          scheme_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_schemes_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "order_aging"
            referencedColumns: ["order_id"]
          },
          {
            foreignKeyName: "order_schemes_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_schemes_scheme_id_fkey"
            columns: ["scheme_id"]
            isOneToOne: false
            referencedRelation: "schemes"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          booked_at: string | null
          cancel_advance_action: string
          cancel_reason: string
          cancelled_at: string | null
          cancelled_by: string | null
          company_id: string
          created_at: string
          date: string
          delivered_at: string | null
          delivery_status: Database["public"]["Enums"]["delivery_status"]
          dispatch_date: string | null
          dispatch_remarks: string
          distributor_id: string
          distributor_name: string
          driver_name: string
          godown_id: string | null
          id: string
          idempotency_key: string | null
          order_number: string
          payment_mode: Database["public"]["Enums"]["payment_mode"]
          payment_status: Database["public"]["Enums"]["payment_status"]
          salesperson_id: string
          salesperson_name: string
          scheme_savings: number
          total: number
          updated_at: string
          vehicle: string
        }
        ComputedFields: never
        Insert: {
          booked_at?: string | null
          cancel_advance_action?: string
          cancel_reason?: string
          cancelled_at?: string | null
          cancelled_by?: string | null
          company_id: string
          created_at?: string
          date?: string
          delivered_at?: string | null
          delivery_status?: Database["public"]["Enums"]["delivery_status"]
          dispatch_date?: string | null
          dispatch_remarks?: string
          distributor_id: string
          distributor_name: string
          driver_name?: string
          godown_id?: string | null
          id?: string
          idempotency_key?: string | null
          order_number: string
          payment_mode?: Database["public"]["Enums"]["payment_mode"]
          payment_status?: Database["public"]["Enums"]["payment_status"]
          salesperson_id: string
          salesperson_name: string
          scheme_savings?: number
          total?: number
          updated_at?: string
          vehicle?: string
        }
        Update: {
          booked_at?: string | null
          cancel_advance_action?: string
          cancel_reason?: string
          cancelled_at?: string | null
          cancelled_by?: string | null
          company_id?: string
          created_at?: string
          date?: string
          delivered_at?: string | null
          delivery_status?: Database["public"]["Enums"]["delivery_status"]
          dispatch_date?: string | null
          dispatch_remarks?: string
          distributor_id?: string
          distributor_name?: string
          driver_name?: string
          godown_id?: string | null
          id?: string
          idempotency_key?: string | null
          order_number?: string
          payment_mode?: Database["public"]["Enums"]["payment_mode"]
          payment_status?: Database["public"]["Enums"]["payment_status"]
          salesperson_id?: string
          salesperson_name?: string
          scheme_savings?: number
          total?: number
          updated_at?: string
          vehicle?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "dealer_aging"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "orders_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "dealer_balances"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "orders_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_godown_id_fkey"
            columns: ["godown_id"]
            isOneToOne: false
            referencedRelation: "godowns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_salesperson_id_fkey"
            columns: ["salesperson_id"]
            isOneToOne: false
            referencedRelation: "salespersons"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_audit_log: {
        Row: {
          action: string
          actor: string | null
          created_at: string
          id: string
          metadata: NonNullable<Json>
          target_id: string
          target_type: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          target_id?: string
          target_type?: string
        }
        Update: {
          action?: string
          actor?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          target_id?: string
          target_type?: string
        }
        Relationships: []
      }
      platform_staff: {
        Row: {
          created_at: string
          level: string
          note: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          level?: string
          note?: string
          user_id: string
        }
        Update: {
          created_at?: string
          level?: string
          note?: string
          user_id?: string
        }
        Relationships: []
      }
      product_units: {
        Row: {
          company_id: string
          conversion_factor: number
          created_at: string
          id: string
          is_archived: boolean
          product_id: string
          unit_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          conversion_factor: number
          created_at?: string
          id?: string
          is_archived?: boolean
          product_id: string
          unit_name: string
          updated_at?: string
        }
        Update: {
          company_id?: string
          conversion_factor?: number
          created_at?: string
          id?: string
          is_archived?: boolean
          product_id?: string
          unit_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_units_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_units_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          avg_cost: number
          base_price: number
          company_id: string
          created_at: string
          gst_rate: number | null
          gst_rate_confirmed: boolean
          hsn_code: string
          id: string
          item_kind: string
          name: string
          sku: string
          total_sold: number
          unit: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avg_cost?: number
          base_price?: number
          company_id: string
          created_at?: string
          gst_rate?: number | null
          gst_rate_confirmed?: boolean
          hsn_code?: string
          id?: string
          item_kind?: string
          name: string
          sku: string
          total_sold?: number
          unit?: string
          updated_at?: string
        }
        Update: {
          avg_cost?: number
          base_price?: number
          company_id?: string
          created_at?: string
          gst_rate?: number | null
          gst_rate_confirmed?: boolean
          hsn_code?: string
          id?: string
          item_kind?: string
          name?: string
          sku?: string
          total_sold?: number
          unit?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          company_id: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          phone: string
          role_self_selected: string | null
          team_size: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          phone?: string
          role_self_selected?: string | null
          team_size?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          company_id?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          phone?: string
          role_self_selected?: string | null
          team_size?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_bill_lines: {
        Row: {
          bill_id: string
          cgst_amount: number
          created_at: string
          gst_rate: number
          id: string
          igst_amount: number
          line_total: number
          product_id: string
          product_name: string
          quantity: number
          rate: number
          sgst_amount: number
          taxable_value: number
          unit: string
        }
        ComputedFields: never
        Insert: {
          bill_id: string
          cgst_amount?: number
          created_at?: string
          gst_rate?: number
          id?: string
          igst_amount?: number
          line_total: number
          product_id: string
          product_name: string
          quantity: number
          rate: number
          sgst_amount?: number
          taxable_value: number
          unit?: string
        }
        Update: {
          bill_id?: string
          cgst_amount?: number
          created_at?: string
          gst_rate?: number
          id?: string
          igst_amount?: number
          line_total?: number
          product_id?: string
          product_name?: string
          quantity?: number
          rate?: number
          sgst_amount?: number
          taxable_value?: number
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_bill_lines_bill_id_fkey"
            columns: ["bill_id"]
            isOneToOne: false
            referencedRelation: "purchase_bills"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_bill_lines_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_bills: {
        Row: {
          bill_date: string
          cancel_reason: string
          cancelled_at: string | null
          cgst_amount: number
          company_id: string
          created_at: string
          godown_id: string
          grand_total: number
          id: string
          idempotency_key: string | null
          igst_amount: number
          notes: string
          posted_by: string | null
          sgst_amount: number
          status: string
          subtotal: number
          supplier_bill_no: string
          supplier_id: string
          supplier_name: string
          supply_type: string
          total_tax: number
        }
        ComputedFields: never
        Insert: {
          bill_date: string
          cancel_reason?: string
          cancelled_at?: string | null
          cgst_amount?: number
          company_id: string
          created_at?: string
          godown_id: string
          grand_total?: number
          id?: string
          idempotency_key?: string | null
          igst_amount?: number
          notes?: string
          posted_by?: string | null
          sgst_amount?: number
          status?: string
          subtotal?: number
          supplier_bill_no: string
          supplier_id: string
          supplier_name: string
          supply_type?: string
          total_tax?: number
        }
        Update: {
          bill_date?: string
          cancel_reason?: string
          cancelled_at?: string | null
          cgst_amount?: number
          company_id?: string
          created_at?: string
          godown_id?: string
          grand_total?: number
          id?: string
          idempotency_key?: string | null
          igst_amount?: number
          notes?: string
          posted_by?: string | null
          sgst_amount?: number
          status?: string
          subtotal?: number
          supplier_bill_no?: string
          supplier_id?: string
          supplier_name?: string
          supply_type?: string
          total_tax?: number
        }
        Relationships: [
          {
            foreignKeyName: "purchase_bills_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_bills_godown_id_fkey"
            columns: ["godown_id"]
            isOneToOne: false
            referencedRelation: "godowns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_bills_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_return_lines: {
        Row: {
          bill_line_id: string
          created_at: string
          id: string
          line_total: number
          product_id: string
          product_name: string
          quantity: number
          return_id: string
          tax_amount: number
          taxable_value: number
        }
        ComputedFields: never
        Insert: {
          bill_line_id: string
          created_at?: string
          id?: string
          line_total: number
          product_id: string
          product_name: string
          quantity: number
          return_id: string
          tax_amount: number
          taxable_value: number
        }
        Update: {
          bill_line_id?: string
          created_at?: string
          id?: string
          line_total?: number
          product_id?: string
          product_name?: string
          quantity?: number
          return_id?: string
          tax_amount?: number
          taxable_value?: number
        }
        Relationships: [
          {
            foreignKeyName: "purchase_return_lines_bill_line_id_fkey"
            columns: ["bill_line_id"]
            isOneToOne: false
            referencedRelation: "purchase_bill_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_return_lines_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_return_lines_return_id_fkey"
            columns: ["return_id"]
            isOneToOne: false
            referencedRelation: "purchase_returns"
            referencedColumns: ["id"]
          },
        ]
      }
      purchase_returns: {
        Row: {
          bill_id: string
          company_id: string
          created_at: string
          grand_total: number
          id: string
          idempotency_key: string | null
          posted_by: string | null
          reason: string
          return_date: string
          subtotal: number
          supplier_id: string
          total_tax: number
        }
        ComputedFields: never
        Insert: {
          bill_id: string
          company_id: string
          created_at?: string
          grand_total?: number
          id?: string
          idempotency_key?: string | null
          posted_by?: string | null
          reason?: string
          return_date: string
          subtotal?: number
          supplier_id: string
          total_tax?: number
        }
        Update: {
          bill_id?: string
          company_id?: string
          created_at?: string
          grand_total?: number
          id?: string
          idempotency_key?: string | null
          posted_by?: string | null
          reason?: string
          return_date?: string
          subtotal?: number
          supplier_id?: string
          total_tax?: number
        }
        Relationships: [
          {
            foreignKeyName: "purchase_returns_bill_id_fkey"
            columns: ["bill_id"]
            isOneToOne: false
            referencedRelation: "purchase_bills"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_returns_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "purchase_returns_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      return_line_ledger: {
        Row: {
          base_quantity: number
          claim_line_id: string | null
          company_id: string
          conversion_factor: number
          created_at: string
          created_by: string | null
          credit_note_line_id: string | null
          entered_quantity: number
          entered_unit: string
          id: string
          invoice_id: string
          invoice_line_id: string
          kind: string
          product_id: string | null
          product_unit_id: string | null
          source: string
        }
        ComputedFields: never
        Insert: {
          base_quantity: number
          claim_line_id?: string | null
          company_id: string
          conversion_factor: number
          created_at?: string
          created_by?: string | null
          credit_note_line_id?: string | null
          entered_quantity: number
          entered_unit: string
          id?: string
          invoice_id: string
          invoice_line_id: string
          kind: string
          product_id?: string | null
          product_unit_id?: string | null
          source?: string
        }
        Update: {
          base_quantity?: number
          claim_line_id?: string | null
          company_id?: string
          conversion_factor?: number
          created_at?: string
          created_by?: string | null
          credit_note_line_id?: string | null
          entered_quantity?: number
          entered_unit?: string
          id?: string
          invoice_id?: string
          invoice_line_id?: string
          kind?: string
          product_id?: string | null
          product_unit_id?: string | null
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "return_line_ledger_claim_line_id_fkey"
            columns: ["claim_line_id"]
            isOneToOne: false
            referencedRelation: "claim_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "return_line_ledger_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "return_line_ledger_credit_note_line_id_fkey"
            columns: ["credit_note_line_id"]
            isOneToOne: false
            referencedRelation: "credit_note_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "return_line_ledger_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoice_balances"
            referencedColumns: ["invoice_id"]
          },
          {
            foreignKeyName: "return_line_ledger_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "return_line_ledger_invoice_line_id_fkey"
            columns: ["invoice_line_id"]
            isOneToOne: false
            referencedRelation: "invoice_lines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "return_line_ledger_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "return_line_ledger_product_unit_id_fkey"
            columns: ["product_unit_id"]
            isOneToOne: false
            referencedRelation: "product_units"
            referencedColumns: ["id"]
          },
        ]
      }
      role_capabilities_default: {
        Row: {
          capability: Database["public"]["Enums"]["capability_key"]
          role: Database["public"]["Enums"]["app_role"]
        }
        ComputedFields: never
        Insert: {
          capability: Database["public"]["Enums"]["capability_key"]
          role: Database["public"]["Enums"]["app_role"]
        }
        Update: {
          capability?: Database["public"]["Enums"]["capability_key"]
          role?: Database["public"]["Enums"]["app_role"]
        }
        Relationships: []
      }
      salespersons: {
        Row: {
          company_id: string
          created_at: string
          email: string
          id: string
          name: string
          phone: string
          region: string
          total_orders: number
          total_value: number
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          email?: string
          id?: string
          name: string
          phone?: string
          region?: string
          total_orders?: number
          total_value?: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          company_id?: string
          created_at?: string
          email?: string
          id?: string
          name?: string
          phone?: string
          region?: string
          total_orders?: number
          total_value?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "salespersons_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      schemes: {
        Row: {
          buy_qty: number
          company_id: string
          created_at: string
          dealer_id: string | null
          description: string
          discount_percent: number
          flat_amount: number
          free_product_id: string | null
          free_qty: number
          id: string
          is_active: boolean
          is_combinable: boolean
          min_order_value: number
          min_qty: number
          name: string
          product_id: string | null
          product_ids: string[] | null
          scheme_type: string
          updated_at: string
          valid_from: string
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          buy_qty?: number
          company_id: string
          created_at?: string
          dealer_id?: string | null
          description?: string
          discount_percent?: number
          flat_amount?: number
          free_product_id?: string | null
          free_qty?: number
          id?: string
          is_active?: boolean
          is_combinable?: boolean
          min_order_value?: number
          min_qty?: number
          name: string
          product_id?: string | null
          product_ids?: string[] | null
          scheme_type?: string
          updated_at?: string
          valid_from?: string
          valid_until?: string | null
        }
        Update: {
          buy_qty?: number
          company_id?: string
          created_at?: string
          dealer_id?: string | null
          description?: string
          discount_percent?: number
          flat_amount?: number
          free_product_id?: string | null
          free_qty?: number
          id?: string
          is_active?: boolean
          is_combinable?: boolean
          min_order_value?: number
          min_qty?: number
          name?: string
          product_id?: string | null
          product_ids?: string[] | null
          scheme_type?: string
          updated_at?: string
          valid_from?: string
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "schemes_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "schemes_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealer_aging"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "schemes_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "dealer_balances"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "schemes_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "schemes_free_product_id_fkey"
            columns: ["free_product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "schemes_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      secondary_sales: {
        Row: {
          company_id: string
          created_at: string
          date: string
          distributor_id: string
          id: string
          product_id: string
          product_name: string
          quantity: number
          remarks: string
          retailer_name: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          date?: string
          distributor_id: string
          id?: string
          product_id: string
          product_name?: string
          quantity?: number
          remarks?: string
          retailer_name?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          date?: string
          distributor_id?: string
          id?: string
          product_id?: string
          product_name?: string
          quantity?: number
          remarks?: string
          retailer_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "secondary_sales_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "secondary_sales_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "dealer_aging"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "secondary_sales_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "dealer_balances"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "secondary_sales_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "secondary_sales_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      shop_prospects: {
        Row: {
          area: string
          company_id: string
          converted_distributor_id: string | null
          created_at: string
          created_by: string
          created_by_name: string
          found_by_salesperson_id: string | null
          id: string
          name: string
          note: string
          owner_name: string
          phone: string
          shop_type: string
          stage: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          area?: string
          company_id: string
          converted_distributor_id?: string | null
          created_at?: string
          created_by?: string
          created_by_name?: string
          found_by_salesperson_id?: string | null
          id?: string
          name: string
          note?: string
          owner_name?: string
          phone?: string
          shop_type?: string
          stage?: string
          updated_at?: string
        }
        Update: {
          area?: string
          company_id?: string
          converted_distributor_id?: string | null
          created_at?: string
          created_by?: string
          created_by_name?: string
          found_by_salesperson_id?: string | null
          id?: string
          name?: string
          note?: string
          owner_name?: string
          phone?: string
          shop_type?: string
          stage?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shop_prospects_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shop_prospects_converted_distributor_id_fkey"
            columns: ["converted_distributor_id"]
            isOneToOne: false
            referencedRelation: "dealer_aging"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "shop_prospects_converted_distributor_id_fkey"
            columns: ["converted_distributor_id"]
            isOneToOne: false
            referencedRelation: "dealer_balances"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "shop_prospects_converted_distributor_id_fkey"
            columns: ["converted_distributor_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shop_prospects_found_by_salesperson_id_fkey"
            columns: ["found_by_salesperson_id"]
            isOneToOne: false
            referencedRelation: "salespersons"
            referencedColumns: ["id"]
          },
        ]
      }
      shop_visits: {
        Row: {
          company_id: string
          created_at: string
          created_by: string
          created_by_name: string
          distributor_id: string
          id: string
          note: string
          outcome: string
          promise_amount: number | null
          promise_date: string | null
          promise_status: string
          updated_at: string
          visited_by_salesperson_id: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          created_by?: string
          created_by_name?: string
          distributor_id: string
          id?: string
          note?: string
          outcome: string
          promise_amount?: number | null
          promise_date?: string | null
          promise_status?: string
          updated_at?: string
          visited_by_salesperson_id?: string | null
        }
        Update: {
          company_id?: string
          created_at?: string
          created_by?: string
          created_by_name?: string
          distributor_id?: string
          id?: string
          note?: string
          outcome?: string
          promise_amount?: number | null
          promise_date?: string | null
          promise_status?: string
          updated_at?: string
          visited_by_salesperson_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shop_visits_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shop_visits_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "dealer_aging"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "shop_visits_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "dealer_balances"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "shop_visits_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shop_visits_visited_by_salesperson_id_fkey"
            columns: ["visited_by_salesperson_id"]
            isOneToOne: false
            referencedRelation: "salespersons"
            referencedColumns: ["id"]
          },
        ]
      }
      signal_acknowledgements: {
        Row: {
          actor: string
          assigned_to: string | null
          company_id: string
          created_at: string
          id: string
          resolved_at: string | null
          signal_key: string
          snoozed_until: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actor: string
          assigned_to?: string | null
          company_id: string
          created_at?: string
          id?: string
          resolved_at?: string | null
          signal_key: string
          snoozed_until?: string | null
          updated_at?: string
        }
        Update: {
          actor?: string
          assigned_to?: string | null
          company_id?: string
          created_at?: string
          id?: string
          resolved_at?: string | null
          signal_key?: string
          snoozed_until?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      stock_deductions: {
        Row: {
          company_id: string
          created_at: string
          date: string
          godown_id: string
          id: string
          order_id: string | null
          product_id: string
          quantity_deducted: number
          source: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          date?: string
          godown_id: string
          id?: string
          order_id?: string | null
          product_id: string
          quantity_deducted: number
          source?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          date?: string
          godown_id?: string
          id?: string
          order_id?: string | null
          product_id?: string
          quantity_deducted?: number
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_deductions_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_deductions_godown_id_fkey"
            columns: ["godown_id"]
            isOneToOne: false
            referencedRelation: "godowns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_deductions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "order_aging"
            referencedColumns: ["order_id"]
          },
          {
            foreignKeyName: "stock_deductions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_deductions_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_items: {
        Row: {
          company_id: string
          created_at: string
          godown_id: string
          id: string
          last_deducted_date: string | null
          product_id: string
          quantity: number
          threshold: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          godown_id: string
          id?: string
          last_deducted_date?: string | null
          product_id: string
          quantity?: number
          threshold?: number
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          godown_id?: string
          id?: string
          last_deducted_date?: string | null
          product_id?: string
          quantity?: number
          threshold?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_items_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_items_godown_id_fkey"
            columns: ["godown_id"]
            isOneToOne: false
            referencedRelation: "godowns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_movements: {
        Row: {
          actor: string | null
          company_id: string
          created_at: string
          delta: number
          godown_id: string
          id: string
          idempotency_key: string | null
          movement_type: string
          note: string
          product_id: string
          source_doc_id: string | null
          source_doc_type: string
        }
        ComputedFields: never
        Insert: {
          actor?: string | null
          company_id: string
          created_at?: string
          delta: number
          godown_id: string
          id?: string
          idempotency_key?: string | null
          movement_type: string
          note?: string
          product_id: string
          source_doc_id?: string | null
          source_doc_type?: string
        }
        Update: {
          actor?: string | null
          company_id?: string
          created_at?: string
          delta?: number
          godown_id?: string
          id?: string
          idempotency_key?: string | null
          movement_type?: string
          note?: string
          product_id?: string
          source_doc_id?: string | null
          source_doc_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_movements_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_movements_godown_id_fkey"
            columns: ["godown_id"]
            isOneToOne: false
            referencedRelation: "godowns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_movements_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      supplier_payments: {
        Row: {
          amount: number
          company_id: string
          created_at: string
          id: string
          idempotency_key: string | null
          mode: Database["public"]["Enums"]["payment_mode"]
          note: string
          paid_on: string
          posted_by: string | null
          reference: string
          status: string
          supplier_id: string
          void_reason: string
          voided_at: string | null
          voided_by: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          company_id: string
          created_at?: string
          id?: string
          idempotency_key?: string | null
          mode: Database["public"]["Enums"]["payment_mode"]
          note?: string
          paid_on: string
          posted_by?: string | null
          reference?: string
          status?: string
          supplier_id: string
          void_reason?: string
          voided_at?: string | null
          voided_by?: string | null
        }
        Update: {
          amount?: number
          company_id?: string
          created_at?: string
          id?: string
          idempotency_key?: string | null
          mode?: Database["public"]["Enums"]["payment_mode"]
          note?: string
          paid_on?: string
          posted_by?: string | null
          reference?: string
          status?: string
          supplier_id?: string
          void_reason?: string
          voided_at?: string | null
          voided_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "supplier_payments_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_payments_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      suppliers: {
        Row: {
          address: string
          company_id: string
          created_at: string
          gstin: string
          id: string
          name: string
          opening_balance: number
          phone: string
          state_code: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string
          company_id: string
          created_at?: string
          gstin?: string
          id?: string
          name: string
          opening_balance?: number
          phone?: string
          state_code?: string
          updated_at?: string
        }
        Update: {
          address?: string
          company_id?: string
          created_at?: string
          gstin?: string
          id?: string
          name?: string
          opening_balance?: number
          phone?: string
          state_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "suppliers_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      tally_settings: {
        Row: {
          company_id: string
          ledgers: NonNullable<Json>
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          ledgers?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          company_id?: string
          ledgers?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tally_settings_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: true
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      targets: {
        Row: {
          company_id: string
          created_at: string
          entity_id: string
          entity_name: string
          entity_type: string
          id: string
          period_start: string
          period_type: string
          target_orders: number
          target_revenue: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          entity_id: string
          entity_name?: string
          entity_type?: string
          id?: string
          period_start: string
          period_type?: string
          target_orders?: number
          target_revenue?: number
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          entity_id?: string
          entity_name?: string
          entity_type?: string
          id?: string
          period_start?: string
          period_type?: string
          target_orders?: number
          target_revenue?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "targets_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      team_invites: {
        Row: {
          accepted_at: string | null
          capability_overrides: NonNullable<Json>
          company_id: string
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string
          role: Database["public"]["Enums"]["app_role"]
          status: Database["public"]["Enums"]["invite_status"]
          token: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          capability_overrides?: NonNullable<Json>
          company_id: string
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          invited_by: string
          role: Database["public"]["Enums"]["app_role"]
          status?: Database["public"]["Enums"]["invite_status"]
          token?: string
        }
        Update: {
          accepted_at?: string | null
          capability_overrides?: NonNullable<Json>
          company_id?: string
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string
          role?: Database["public"]["Enums"]["app_role"]
          status?: Database["public"]["Enums"]["invite_status"]
          token?: string
        }
        Relationships: []
      }
      user_capability_overrides: {
        Row: {
          capability: Database["public"]["Enums"]["capability_key"]
          created_at: string
          granted: boolean
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          capability: Database["public"]["Enums"]["capability_key"]
          created_at?: string
          granted: boolean
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          capability?: Database["public"]["Enums"]["capability_key"]
          created_at?: string
          granted?: boolean
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      dealer_aging: {
        Row: {
          bucket_0_30: number | null
          bucket_31_60: number | null
          bucket_61_90: number | null
          bucket_90_plus: number | null
          company_id: string | null
          credit_limit: number | null
          distributor_id: string | null
          distributor_name: string | null
          oldest_age_days: number | null
          partial_count: number | null
          total_outstanding: number | null
          worst_bucket: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "distributors_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      dealer_balances: {
        Row: {
          balance_due: number | null
          billed_total: number | null
          company_id: string | null
          credit_limit: number | null
          credited_total: number | null
          distributor_id: string | null
          distributor_name: string | null
          received_total: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "distributors_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_balances: {
        Row: {
          amount_credited: number | null
          amount_received: number | null
          balance_due: number | null
          buyer_name: string | null
          company_id: string | null
          invoice_date: string | null
          invoice_id: string | null
          invoice_number: string | null
          invoice_total: number | null
          order_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "invoices_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_source_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "order_aging"
            referencedColumns: ["order_id"]
          },
          {
            foreignKeyName: "invoices_source_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_aging: {
        Row: {
          age_days: number | null
          bucket: string | null
          company_id: string | null
          delivered_at: string | null
          distributor_id: string | null
          distributor_name: string | null
          order_date: string | null
          order_id: string | null
          order_number: string | null
          outstanding_amount: number | null
          payment_status: Database["public"]["Enums"]["payment_status"] | null
        }
        ComputedFields: never
        Insert: {
          age_days?: never
          bucket?: never
          company_id?: string | null
          delivered_at?: string | null
          distributor_id?: string | null
          distributor_name?: string | null
          order_date?: string | null
          order_id?: string | null
          order_number?: string | null
          outstanding_amount?: never
          payment_status?: Database["public"]["Enums"]["payment_status"] | null
        }
        Update: {
          age_days?: never
          bucket?: never
          company_id?: string | null
          delivered_at?: string | null
          distributor_id?: string | null
          distributor_name?: string | null
          order_date?: string | null
          order_id?: string | null
          order_number?: string | null
          outstanding_amount?: never
          payment_status?: Database["public"]["Enums"]["payment_status"] | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "dealer_aging"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "orders_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "dealer_balances"
            referencedColumns: ["distributor_id"]
          },
          {
            foreignKeyName: "orders_distributor_id_fkey"
            columns: ["distributor_id"]
            isOneToOne: false
            referencedRelation: "distributors"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      _access_clean: {
        Args: {
          p_overrides: Json
          p_role: Database["public"]["Enums"]["app_role"]
        }
        Returns: Json
      }
      _access_toggleable: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["capability_key"][]
      }
      _buying_move_stock: {
        Args: {
          p_company: string
          p_delta: number
          p_doc: string
          p_doc_type: string
          p_godown: string
          p_note: string
          p_product: string
          p_type: string
        }
        Returns: undefined
      }
      _buying_refresh_avg_cost: {
        Args: { p_product: string }
        Returns: undefined
      }
      _place_extra_money: {
        Args: {
          p_action: string
          p_amount: number
          p_company: string
          p_dealer: string
          p_mode: Database["public"]["Enums"]["payment_mode"]
          p_note: string
          p_paid_on: string
          p_parent: string
          p_reference: string
        }
        Returns: Json
      }
      _sp_same_company: {
        Args: { _company: string; _sp: string }
        Returns: undefined
      }
      accept_team_invite: { Args: { p_token: string }; Returns: Json }
      activity_summary: {
        Args: { p_from: string; p_to: string }
        Returns: Json
      }
      adjust_stock_atomic: {
        Args: {
          p_godown_id: string
          p_new_quantity: number
          p_note?: string
          p_product_id: string
          p_threshold?: number
        }
        Returns: Json
      }
      aging_bucket_rank: { Args: { b: string }; Returns: number }
      amount_in_words_inr: { Args: { p_amount: number }; Returns: string }
      book_order_atomic:
        | {
            Args: {
              p_applied_schemes?: Json
              p_date: string
              p_distributor_id: string
              p_godown_id?: string
              p_lines: Json
              p_remarks?: string
              p_salesperson_id: string
              p_scheme_savings?: number
            }
            Returns: Json
          }
        | {
            Args: {
              p_applied_schemes: Json
              p_date: string
              p_distributor_id: string
              p_godown_id: string
              p_idempotency_key: string
              p_lines: Json
              p_remarks: string
              p_salesperson_id: string
              p_scheme_savings: number
            }
            Returns: Json
          }
      cancel_order_atomic: {
        Args: {
          p_advance_action?: string
          p_order_id: string
          p_reason: string
        }
        Returns: Json
      }
      cancel_purchase_bill_atomic: {
        Args: { p_bill_id: string; p_reason: string }
        Returns: Json
      }
      change_member_role_atomic: {
        Args: {
          p_role: Database["public"]["Enums"]["app_role"]
          p_user: string
        }
        Returns: Json
      }
      check_aging_transitions: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      convert_prospect_to_dealer_atomic: {
        Args: { p_prospect_id: string }
        Returns: Json
      }
      dealer_outstanding: { Args: { p_dealer: string }; Returns: number }
      delete_godown_atomic: { Args: { p_godown_id: string }; Returns: Json }
      delete_member_atomic: {
        Args: { member_id: string }
        Returns: {
          success: boolean
        }[]
      }
      delete_order_atomic: { Args: { p_order_id: string }; Returns: Json }
      dispatch_and_bill_order_atomic: {
        Args: {
          p_dispatch_date?: string
          p_dispatch_remarks?: string
          p_driver_name?: string
          p_godown_id?: string
          p_order_id: string
          p_override_credit?: boolean
          p_vehicle?: string
        }
        Returns: Json
      }
      dispatch_order_atomic: {
        Args: {
          p_dispatch_date?: string
          p_dispatch_remarks?: string
          p_driver_name?: string
          p_order_id: string
          p_vehicle?: string
        }
        Returns: Json
      }
      fy_of: { Args: { p_date: string }; Returns: string }
      get_company_id: { Args: Record<PropertyKey, never>; Returns: string }
      get_cron_secret: { Args: Record<PropertyKey, never>; Returns: string }
      get_invite_by_token: {
        Args: { p_token: string }
        Returns: {
          company_name: string
          email: string
          expires_at: string
          inviter_name: string
          role: Database["public"]["Enums"]["app_role"]
          status: Database["public"]["Enums"]["invite_status"]
        }[]
      }
      get_next_invoice_number: {
        Args: { target_company_id: string }
        Returns: {
          prefix: string
          seq: number
        }[]
      }
      get_next_order_number: {
        Args: { target_company_id: string }
        Returns: {
          prefix: string
          seq: number
        }[]
      }
      has_capability: {
        Args: {
          _capability: Database["public"]["Enums"]["capability_key"]
          _user_id: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      insert_order_atomic: {
        Args: {
          p_company_id: string
          p_date: string
          p_delivery_status?: Database["public"]["Enums"]["delivery_status"]
          p_dispatch_date?: string
          p_dispatch_remarks?: string
          p_distributor_id: string
          p_distributor_name: string
          p_driver_name?: string
          p_godown_id?: string
          p_payment_mode: Database["public"]["Enums"]["payment_mode"]
          p_payment_status: Database["public"]["Enums"]["payment_status"]
          p_salesperson_id: string
          p_salesperson_name: string
          p_scheme_savings?: number
          p_total: number
          p_vehicle?: string
        }
        Returns: {
          id: string
          order_number: string
          seq: number
        }[]
      }
      is_master_owner: { Args: { _user?: string }; Returns: boolean }
      is_platform_staff: { Args: { _user_id: string }; Returns: boolean }
      log_failed_attempt: {
        Args: {
          p_action: string
          p_amount?: number
          p_entity_id?: string
          p_entity_type: string
          p_outcome: string
          p_reason: string
          p_summary: string
        }
        Returns: undefined
      }
      mark_money_given_back_atomic: {
        Args: { p_note?: string; p_payment_id: string }
        Returns: Json
      }
      mark_order_delivered_atomic: {
        Args: { p_delivered_on?: string; p_note?: string; p_order_id: string }
        Returns: Json
      }
      my_capabilities: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["capability_key"][]
      }
      my_pending_invite: { Args: Record<PropertyKey, never>; Returns: string }
      ops_company_detail: { Args: { p_company_id: string }; Returns: Json }
      ops_company_members: {
        Args: { p_company: string }
        Returns: {
          email: string
          full_name: string
          is_master: boolean
          role: string
          user_id: string
        }[]
      }
      ops_guard: {
        Args: { p_action: string; p_target_id?: string; p_target_type?: string }
        Returns: undefined
      }
      ops_list_companies: {
        Args: { p_limit?: number; p_offset?: number; p_search?: string }
        Returns: {
          billed_value: number
          created_at: string
          id: string
          invoice_count: number
          last_activity: string
          member_count: number
          name: string
          order_count: number
          outstanding: number
          owner_email: string
          owner_name: string
          total_count: number
          trial_ends_at: string
        }[]
      }
      ops_list_users: {
        Args: { p_limit?: number; p_offset?: number; p_search?: string }
        Returns: {
          company_id: string
          company_name: string
          created_at: string
          email: string
          full_name: string
          phone: string
          role: string
          total_count: number
          updated_at: string
          user_id: string
        }[]
      }
      ops_platform_summary: { Args: Record<PropertyKey, never>; Returns: Json }
      ops_recent_activity: {
        Args: { p_limit?: number }
        Returns: {
          action: string
          company_id: string
          company_name: string
          created_at: string
          entity_type: string
          id: string
          summary: string
          user_name: string
        }[]
      }
      ops_recent_errors: {
        Args: { p_limit?: number; p_only_open?: boolean }
        Returns: {
          company_id: string
          company_name: string
          created_at: string
          id: string
          message: string
          resolved: boolean
          severity: string
          source: string
          stack: string
          user_email: string
        }[]
      }
      order_bill_equivalent: { Args: { p_order_id: string }; Returns: number }
      platform_reassign_master_owner: {
        Args: { p_company: string; p_new_user: string; p_reason: string }
        Returns: Json
      }
      preview_dispatch_impact: {
        Args: { p_order_id: string }
        Returns: {
          after_qty: number
          current_qty: number
          product_id: string
          product_name: string
          required_qty: number
          will_go_negative: boolean
        }[]
      }
      record_invoice_payment_atomic: {
        Args: {
          p_amount: number
          p_extra_action?: string
          p_idempotency_key?: string
          p_invoice_id: string
          p_mode: Database["public"]["Enums"]["payment_mode"]
          p_note?: string
          p_paid_on?: string
          p_reference?: string
        }
        Returns: Json
      }
      record_order_payment_atomic: {
        Args: {
          p_amount: number
          p_extra_action?: string
          p_idempotency_key?: string
          p_mode: Database["public"]["Enums"]["payment_mode"]
          p_note?: string
          p_order_id: string
          p_paid_on?: string
          p_reference?: string
        }
        Returns: Json
      }
      record_purchase_bill_atomic: {
        Args: {
          p_bill_date: string
          p_godown_id: string
          p_idempotency_key: string
          p_lines: Json
          p_notes: string
          p_supplier_bill_no: string
          p_supplier_id: string
        }
        Returns: Json
      }
      record_return_and_credit_atomic: {
        Args: {
          p_godown_id?: string
          p_idempotency_key?: string
          p_lines: Json
          p_note_date?: string
          p_order_id: string
          p_reason?: string
        }
        Returns: Json
      }
      record_supplier_payment_atomic: {
        Args: {
          p_amount: number
          p_idempotency_key: string
          p_mode: Database["public"]["Enums"]["payment_mode"]
          p_note: string
          p_paid_on: string
          p_reference: string
          p_supplier_id: string
        }
        Returns: Json
      }
      refresh_dealer_outstanding: {
        Args: { p_dealer: string }
        Returns: undefined
      }
      resend_team_invite: { Args: { p_invite_id: string }; Returns: string }
      resolve_claim_atomic: {
        Args: { p_claim_id: string; p_notes?: string }
        Returns: Json
      }
      return_purchase_atomic: {
        Args: {
          p_bill_id: string
          p_idempotency_key: string
          p_lines: Json
          p_reason: string
          p_return_date: string
        }
        Returns: Json
      }
      reverse_dispatch_for_order: {
        Args: { p_order_id: string }
        Returns: Json
      }
      send_team_invite:
        | {
            Args: {
              p_email: string
              p_role: Database["public"]["Enums"]["app_role"]
            }
            Returns: string
          }
        | {
            Args: {
              p_email: string
              p_overrides: Json
              p_role: Database["public"]["Enums"]["app_role"]
            }
            Returns: string
          }
      set_member_access_atomic: {
        Args: { p_overrides: Json; p_user: string }
        Returns: Json
      }
      set_member_access_checked: {
        Args: {
          p_expected: Json
          p_expected_role: Database["public"]["Enums"]["app_role"]
          p_overrides: Json
          p_user: string
        }
        Returns: Json
      }
      setup_new_company: {
        Args: { p_company_name: string; p_full_name: string }
        Returns: string
      }
      state_code_of_gstin: { Args: { p_gstin: string }; Returns: string }
      supplier_balance: { Args: { p_supplier: string }; Returns: number }
      target_achievement_summary: {
        Args: { p_period_start: string; p_period_type: string }
        Returns: {
          delivered_count: number
          entity_id: string
          entity_type: string
          fully_returned_count: number
          gross: number
          net: number
          returns_deducted: number
          returns_on_earlier_orders: number
        }[]
      }
      transfer_master_owner_atomic: {
        Args: { p_confirm_text: string; p_new_user: string }
        Returns: Json
      }
      void_invoice_payment_atomic: {
        Args: { p_payment_id: string; p_reason: string }
        Returns: Json
      }
      void_supplier_payment_atomic: {
        Args: { p_payment_id: string; p_reason: string }
        Returns: Json
      }
      words_below_hundred: { Args: { n: number }; Returns: string }
    }
    Enums: {
      app_role:
        | "super_admin"
        | "sales_manager"
        | "accountant"
        | "salesperson"
        | "viewer"
      capability_key:
        | "manage_team"
        | "manage_billing"
        | "see_money"
        | "manage_stock"
        | "manage_schemes"
        | "see_all_dealers"
        | "override_credit_limit"
        | "view_error_logs"
        | "see_own_performance_only"
        | "place_orders"
        | "manage_buying"
        | "manage_business"
      delivery_status: "pending" | "dispatched" | "delivered"
      invite_status: "pending" | "accepted" | "expired"
      payment_mode: "cash" | "bank_transfer" | "cheque" | "upi"
      payment_status: "paid" | "partial" | "pending"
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
      app_role: [
        "super_admin",
        "sales_manager",
        "accountant",
        "salesperson",
        "viewer",
      ],
      capability_key: [
        "manage_team",
        "manage_billing",
        "see_money",
        "manage_stock",
        "manage_schemes",
        "see_all_dealers",
        "override_credit_limit",
        "view_error_logs",
        "see_own_performance_only",
        "place_orders",
        "manage_buying",
        "manage_business",
      ],
      delivery_status: ["pending", "dispatched", "delivered"],
      invite_status: ["pending", "accepted", "expired"],
      payment_mode: ["cash", "bank_transfer", "cheque", "upi"],
      payment_status: ["paid", "partial", "pending"],
    },
  },
} as const
