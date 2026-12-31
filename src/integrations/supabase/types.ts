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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      attempts: {
        Row: {
          confidence: number | null
          correct: boolean
          created_at: string
          id: string
          mistake: string | null
          mode: string
          question_id: string
          selected_index: number | null
          session_id: string | null
          time_spent_sec: number
          user_id: string
        }
        Insert: {
          confidence?: number | null
          correct: boolean
          created_at?: string
          id?: string
          mistake?: string | null
          mode?: string
          question_id: string
          selected_index?: number | null
          session_id?: string | null
          time_spent_sec?: number
          user_id?: string
        }
        Update: {
          confidence?: number | null
          correct?: boolean
          created_at?: string
          id?: string
          mistake?: string | null
          mode?: string
          question_id?: string
          selected_index?: number | null
          session_id?: string | null
          time_spent_sec?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attempts_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attempts_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      bookmarks: {
        Row: {
          created_at: string
          question_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          question_id: string
          user_id?: string
        }
        Update: {
          created_at?: string
          question_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookmarks_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      email_reminders: {
        Row: {
          created_at: string
          last_sent_at: string | null
          sent: number
          token: string
          user_id: string
        }
        Insert: {
          created_at?: string
          last_sent_at?: string | null
          sent?: number
          token?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          last_sent_at?: string | null
          sent?: number
          token?: string
          user_id?: string
        }
        Relationships: []
      }
      feedback: {
        Row: {
          created_at: string
          email: string | null
          id: string
          message: string
          page: string | null
          rating: number | null
          user_id: string | null
        }
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          message: string
          page?: string | null
          rating?: number | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          message?: string
          page?: string | null
          rating?: number | null
          user_id?: string | null
        }
        Relationships: []
      }
      passages: {
        Row: {
          source_tag: string | null
          body: string
          created_at: string
          figure_url: string | null
          id: string
          subject: string
          title: string
        }
        Insert: {
          source_tag?: string | null
          body: string
          created_at?: string
          figure_url?: string | null
          id?: string
          subject: string
          title: string
        }
        Update: {
          source_tag?: string | null
          body?: string
          created_at?: string
          figure_url?: string | null
          id?: string
          subject?: string
          title?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          daily_goal: number
          id: string
          last_seen_at: string | null
          name: string | null
          onboarded: boolean
          target_score: number | null
          test_date: string | null
          weak_sections: string[]
        }
        Insert: {
          created_at?: string
          daily_goal?: number
          id: string
          last_seen_at?: string | null
          name?: string | null
          onboarded?: boolean
          target_score?: number | null
          test_date?: string | null
          weak_sections?: string[]
        }
        Update: {
          created_at?: string
          daily_goal?: number
          id?: string
          last_seen_at?: string | null
          name?: string | null
          onboarded?: boolean
          target_score?: number | null
          test_date?: string | null
          weak_sections?: string[]
        }
        Relationships: []
      }
      question_reports: {
        Row: {
          created_at: string
          id: string
          message: string
          question_id: string
          resolved: boolean
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          message: string
          question_id: string
          resolved?: boolean
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          question_id?: string
          resolved?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_reports_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      question_notes: {
        Row: { note: string; question_id: string; updated_at: string; user_id: string }
        Insert: { note: string; question_id: string; updated_at?: string; user_id?: string }
        Update: { note?: string; question_id?: string; updated_at?: string; user_id?: string }
        Relationships: []
      }
      score_guesses: {
        Row: { estimate: number; guessed_at: string; high: number; low: number; real_at: string | null; real_score: number | null; test_date: string; user_id: string }
        Insert: { estimate: number; guessed_at?: string; high: number; low: number; real_at?: string | null; real_score?: number | null; test_date: string; user_id: string }
        Update: { estimate?: number; guessed_at?: string; high?: number; low?: number; real_at?: string | null; real_score?: number | null; test_date?: string; user_id?: string }
        Relationships: []
      }
      questions: {
        Row: {
          category: string | null
          figure: string | null
          fixed_on: string | null
          position: number | null
          qtype: string | null
          skill: string | null
          choices: Json
          correct_index: number
          created_at: string
          difficulty: string
          explanation: string | null
          id: string
          passage_id: string | null
          question_text: string
          source_tag: string | null
          subject: string
          topic: string
        }
        Insert: {
          category?: string | null
          figure?: string | null
          fixed_on?: string | null
          position?: number | null
          qtype?: string | null
          skill?: string | null
          choices: Json
          correct_index: number
          created_at?: string
          difficulty: string
          explanation?: string | null
          id?: string
          passage_id?: string | null
          question_text: string
          source_tag?: string | null
          subject: string
          topic: string
        }
        Update: {
          category?: string | null
          figure?: string | null
          fixed_on?: string | null
          position?: number | null
          qtype?: string | null
          skill?: string | null
          choices?: Json
          correct_index?: number
          created_at?: string
          difficulty?: string
          explanation?: string | null
          id?: string
          passage_id?: string | null
          question_text?: string
          source_tag?: string | null
          subject?: string
          topic?: string
        }
        Relationships: [
          {
            foreignKeyName: "questions_passage_id_fkey"
            columns: ["passage_id"]
            isOneToOne: false
            referencedRelation: "passages"
            referencedColumns: ["id"]
          },
        ]
      }
      roadmap_tasks: {
        Row: {
          completed: boolean
          completed_at: string | null
          created_at: string
          id: string
          title: string
          topic: string | null
          type: string
          user_id: string
          week: number
        }
        Insert: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          title: string
          topic?: string | null
          type?: string
          user_id?: string
          week: number
        }
        Update: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          title?: string
          topic?: string | null
          type?: string
          user_id?: string
          week?: number
        }
        Relationships: []
      }
      sessions: {
        Row: {
          finished_at: string | null
          id: string
          score_json: Json | null
          started_at: string
          subject: string | null
          type: string
          user_id: string
        }
        Insert: {
          finished_at?: string | null
          id?: string
          score_json?: Json | null
          started_at?: string
          subject?: string | null
          type: string
          user_id?: string
        }
        Update: {
          finished_at?: string | null
          id?: string
          score_json?: Json | null
          started_at?: string
          subject?: string | null
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      talk_helped: {
        Row: {
          created_at: string
          post_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          post_id?: string
          user_id?: string
        }
        Relationships: []
      }
      talk_members: {
        Row: {
          approved: boolean
          banned: boolean
          created_at: string
          nickname: string
          user_id: string
        }
        Insert: {
          approved?: boolean
          banned?: boolean
          created_at?: string
          nickname: string
          user_id: string
        }
        Update: {
          approved?: boolean
          banned?: boolean
          created_at?: string
          nickname?: string
          user_id?: string
        }
        Relationships: []
      }
      talk_posts: {
        Row: {
          body: string
          cleared: boolean
          created_at: string
          id: string
          kind: string
          parent_id: string | null
          question_id: string
          status: string
          user_id: string
        }
        Insert: {
          body: string
          cleared?: boolean
          created_at?: string
          id?: string
          kind: string
          parent_id?: string | null
          question_id: string
          status?: string
          user_id: string
        }
        Update: {
          body?: string
          cleared?: boolean
          created_at?: string
          id?: string
          kind?: string
          parent_id?: string | null
          question_id?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      talk_reports: {
        Row: {
          created_at: string
          post_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          post_id?: string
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
      visit_hours: {
        Row: {
          hour: string
          user_id: string
        }
        Insert: {
          hour: string
          user_id: string
        }
        Update: {
          hour?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_daily_active: {
        Args: { days?: number; tz?: string }
        Returns: { day: string; students: number }[]
      }
      admin_daily_series: {
        Args: { days?: number; tz?: string }
        Returns: { day: string; answers: number; visitors: number }[]
      }
      admin_stats: { Args: never; Returns: Json }
      delete_account: { Args: { uid: string }; Returns: undefined }
      admin_users: {
        Args: never
        Returns: { id: string; email: string; name: string | null; created_at: string; last_seen_at: string | null; answers: number }[]
      }
      reminders_claim: { Args: { lim: number }; Returns: { email: string; first_name: string; token: string; days_left: number | null }[] }
      reminders_stop: { Args: { t: string }; Returns: undefined }
      talk_delete: { Args: { post: string }; Returns: undefined }
      talk_feed: {
        Args: { sort?: string }
        Returns: { id: string; question_id: string; subject: string; topic: string; kind: string; body: string | null; nickname: string; answered: boolean; helped: number; replies: number; created_at: string }[]
      }
      talk_join: { Args: { name: string }; Returns: undefined }
      talk_me: { Args: never; Returns: Json }
      talk_moderate: { Args: { action: string; post: string }; Returns: undefined }
      talk_post: { Args: { body: string; kind: string; parent?: string; q: string }; Returns: string }
      talk_queue: {
        Args: never
        Returns: { id: string; question_id: string; question_text: string; kind: string; body: string; status: string; nickname: string; first_post: boolean; reports: number; created_at: string; deleted: boolean }[]
      }
      talk_report: { Args: { post: string }; Returns: undefined }
      talk_thank: { Args: { post: string }; Returns: undefined }
      talk_thread: {
        Args: { q: string }
        Returns: { id: string; parent_id: string | null; kind: string; body: string; status: string; nickname: string; helper: boolean; mine: boolean; helped: number; i_helped: boolean; created_at: string }[]
      }
      chain_see: { Args: { chain: string }; Returns: Json }
      chain_move: { Args: { chain: string; how: string; device: string }; Returns: Json }
      climb_step: { Args: { step: number; fell: boolean; device: string }; Returns: number }
      bait_try: { Args: { bait: string; got: boolean; device: string }; Returns: undefined }
      bait_counts: { Args: { codes: string[] }; Returns: { code: string; tries: number; caught: number }[] }
      type_count: { Args: { kind: string; device: string }; Returns: number }
      game_event: { Args: { game: string; kind: string; device: string }; Returns: undefined }
      game_report: { Args: never; Returns: Json }
      trap_answer: { Args: { d: string; pick: number; device: string }; Returns: Json }
      trap_event: { Args: { kind: string; device: string }; Returns: undefined }
      trap_report: { Args: never; Returns: { day: string; plays: number; shares: number; visits: number; starts: number }[] }
      trap_result: { Args: { d: string }; Returns: Json }
      save_guess: { Args: { estimate: number; low: number; high: number }; Returns: undefined }
      save_real_score: { Args: { t: string; score: number }; Returns: undefined }
      guess_report: { Args: never; Returns: Json }
      touch_presence: { Args: never; Returns: undefined }
      question_keys: {
        Args: { ids: string[] }
        Returns: { id: string; correct_index: number; explanation: string | null }[]
      }
      submit_answers: {
        Args: { answers: Json; p_session?: string; p_mode?: string; p_overwrite?: boolean }
        Returns: { attempt_id: string; question_id: string; correct: boolean | null; correct_index: number | null; explanation: string | null }[]
      }
      change_test_answer: {
        Args: { p_attempt: string; p_selected: number; p_seconds?: number }
        Returns: undefined
      }
      tag_mistake: {
        Args: { p_attempt: string; p_mistake: string | null }
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
    },
  },
} as const
