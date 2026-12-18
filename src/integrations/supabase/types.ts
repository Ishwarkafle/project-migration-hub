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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      audit_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          detail: string | null
          entity: string | null
          entity_id: number | null
          id: number
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          detail?: string | null
          entity?: string | null
          entity_id?: number | null
          id?: number
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          detail?: string | null
          entity?: string | null
          entity_id?: number | null
          id?: number
        }
        Relationships: []
      }
      enquiries: {
        Row: {
          access_notes: string | null
          city: string
          condition: string
          consent: boolean
          consent_at: string
          contact_method: string
          created_at: string
          drivable: boolean
          email: string | null
          full_name: string
          id: number
          ip_hash: string | null
          make: string
          mileage_km: number | null
          model: string
          ownership: string
          phone: string
          postal_code: string
          reference: string | null
          service: string
          status: string
          street: string | null
          updated_at: string
          user_agent: string | null
          vehicle_notes: string | null
          vehicle_year: number
          vin: string | null
        }
        ComputedFields: never
        Insert: {
          access_notes?: string | null
          city: string
          condition: string
          consent?: boolean
          consent_at?: string
          contact_method: string
          created_at?: string
          drivable: boolean
          email?: string | null
          full_name: string
          id?: number
          ip_hash?: string | null
          make: string
          mileage_km?: number | null
          model: string
          ownership: string
          phone: string
          postal_code: string
          reference?: string | null
          service: string
          status?: string
          street?: string | null
          updated_at?: string
          user_agent?: string | null
          vehicle_notes?: string | null
          vehicle_year: number
          vin?: string | null
        }
        Update: {
          access_notes?: string | null
          city?: string
          condition?: string
          consent?: boolean
          consent_at?: string
          contact_method?: string
          created_at?: string
          drivable?: boolean
          email?: string | null
          full_name?: string
          id?: number
          ip_hash?: string | null
          make?: string
          mileage_km?: number | null
          model?: string
          ownership?: string
          phone?: string
          postal_code?: string
          reference?: string | null
          service?: string
          status?: string
          street?: string | null
          updated_at?: string
          user_agent?: string | null
          vehicle_notes?: string | null
          vehicle_year?: number
          vin?: string | null
        }
        Relationships: []
      }
      enquiry_notes: {
        Row: {
          author_id: string | null
          body: string
          created_at: string
          enquiry_id: number
          id: number
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          body: string
          created_at?: string
          enquiry_id: number
          id?: number
        }
        Update: {
          author_id?: string | null
          body?: string
          created_at?: string
          enquiry_id?: number
          id?: number
        }
        Relationships: [
          {
            foreignKeyName: "enquiry_notes_enquiry_id_fkey"
            columns: ["enquiry_id"]
            isOneToOne: false
            referencedRelation: "enquiries"
            referencedColumns: ["id"]
          },
        ]
      }
      enquiry_photos: {
        Row: {
          bytes: number
          created_at: string
          enquiry_id: number
          id: number
          mime: string
          original_name: string
          sha256: string
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          bytes: number
          created_at?: string
          enquiry_id: number
          id?: number
          mime: string
          original_name: string
          sha256: string
          storage_path: string
        }
        Update: {
          bytes?: number
          created_at?: string
          enquiry_id?: number
          id?: number
          mime?: string
          original_name?: string
          sha256?: string
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "enquiry_photos_enquiry_id_fkey"
            columns: ["enquiry_id"]
            isOneToOne: false
            referencedRelation: "enquiries"
            referencedColumns: ["id"]
          },
        ]
      }
      mail_jobs: {
        Row: {
          attempts: number
          created_at: string
          enquiry_id: number
          id: number
          kind: string
          last_error: string | null
          next_attempt_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          enquiry_id: number
          id?: number
          kind: string
          last_error?: string | null
          next_attempt_at?: string
          status?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          enquiry_id?: number
          id?: number
          kind?: string
          last_error?: string | null
          next_attempt_at?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "mail_jobs_enquiry_id_fkey"
            columns: ["enquiry_id"]
            isOneToOne: false
            referencedRelation: "enquiries"
            referencedColumns: ["id"]
          },
        ]
      }
      staff_invites: {
        Row: {
          created_at: string
          email: string
          legacy_admin_id: number | null
          name: string
          role: Database["public"]["Enums"]["app_role"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          legacy_admin_id?: number | null
          name?: string
          role?: Database["public"]["Enums"]["app_role"]
        }
        Update: {
          created_at?: string
          email?: string
          legacy_admin_id?: number | null
          name?: string
          role?: Database["public"]["Enums"]["app_role"]
        }
        Relationships: []
      }
      staff_profiles: {
        Row: {
          email: string
          legacy_admin_id: number | null
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          email?: string
          legacy_admin_id?: number | null
          name?: string
          user_id: string
        }
        Update: {
          email?: string
          legacy_admin_id?: number | null
          name?: string
          user_id?: string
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
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "viewer"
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
      app_role: ["admin", "viewer"],
    },
  },
} as const
