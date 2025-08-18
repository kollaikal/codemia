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
    PostgrestVersion: "12.2.12 (cd3cf9e)"
  }
  public: {
    Tables: {
      ai_learning_analytics: {
        Row: {
          id: number
          last_updated: string | null
          learning_pattern: Json | null
          recommended_focus: string[] | null
          strong_areas: string[] | null
          study_session_duration: unknown | null
          user_id: string
          weak_areas: string[] | null
        }
        Insert: {
          id?: number
          last_updated?: string | null
          learning_pattern?: Json | null
          recommended_focus?: string[] | null
          strong_areas?: string[] | null
          study_session_duration?: unknown | null
          user_id: string
          weak_areas?: string[] | null
        }
        Update: {
          id?: number
          last_updated?: string | null
          learning_pattern?: Json | null
          recommended_focus?: string[] | null
          strong_areas?: string[] | null
          study_session_duration?: unknown | null
          user_id?: string
          weak_areas?: string[] | null
        }
        Relationships: []
      }
      categories: {
        Row: {
          created_at: string
          description: string | null
          id: number
          name: string
          sort_order: number
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: number
          name: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: number
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      codemia: {
        Row: {
          created_at: string
          Email: string
          id: number
          Name: string
          Phone: number
        }
        Insert: {
          created_at?: string
          Email: string
          id?: number
          Name: string
          Phone: number
        }
        Update: {
          created_at?: string
          Email?: string
          id?: number
          Name?: string
          Phone?: number
        }
        Relationships: []
      }
      coding_challenges: {
        Row: {
          created_at: string | null
          description: string
          difficulty: string
          hints: Json | null
          id: number
          language: string
          related_concepts: string[] | null
          solution_code: string | null
          starter_code: string | null
          test_cases: Json
          title: string
          topic_tags: string[] | null
        }
        Insert: {
          created_at?: string | null
          description: string
          difficulty: string
          hints?: Json | null
          id?: number
          language: string
          related_concepts?: string[] | null
          solution_code?: string | null
          starter_code?: string | null
          test_cases: Json
          title: string
          topic_tags?: string[] | null
        }
        Update: {
          created_at?: string | null
          description?: string
          difficulty?: string
          hints?: Json | null
          id?: number
          language?: string
          related_concepts?: string[] | null
          solution_code?: string | null
          starter_code?: string | null
          test_cases?: Json
          title?: string
          topic_tags?: string[] | null
        }
        Relationships: []
      }
      curriculum_paths: {
        Row: {
          created_at: string | null
          description: string | null
          id: number
          language: string
          lessons_order: number[] | null
          level: string
          path_name: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: number
          language: string
          lessons_order?: number[] | null
          level: string
          path_name: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: number
          language?: string
          lessons_order?: number[] | null
          level?: string
          path_name?: string
        }
        Relationships: []
      }
      learning_paths: {
        Row: {
          created_at: string | null
          description: string | null
          difficulty_level: string
          estimated_hours: number | null
          id: number
          language: string
          lesson_order: number[] | null
          prerequisite_paths: number[] | null
          title: string
          topic_category: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          difficulty_level: string
          estimated_hours?: number | null
          id?: number
          language: string
          lesson_order?: number[] | null
          prerequisite_paths?: number[] | null
          title: string
          topic_category: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          difficulty_level?: string
          estimated_hours?: number | null
          id?: number
          language?: string
          lesson_order?: number[] | null
          prerequisite_paths?: number[] | null
          title?: string
          topic_category?: string
        }
        Relationships: []
      }
      lesson_feedback: {
        Row: {
          comment: string | null
          created_at: string
          id: number
          lesson_id: number
          rating: number
          user_id: string
        }
        Insert: {
          comment?: string | null
          created_at?: string
          id?: number
          lesson_id: number
          rating: number
          user_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: number
          lesson_id?: number
          rating?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_feedback_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lessons: {
        Row: {
          category: string
          content: string
          created_at: string
          description: string
          id: number
          language: string | null
          level: string
          sort_order: number
          title: string
          video_url: string | null
          xp: number
        }
        Insert: {
          category: string
          content: string
          created_at?: string
          description: string
          id?: number
          language?: string | null
          level: string
          sort_order?: number
          title: string
          video_url?: string | null
          xp?: number
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          description?: string
          id?: number
          language?: string | null
          level?: string
          sort_order?: number
          title?: string
          video_url?: string | null
          xp?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string | null
          id: string
          phone: string | null
          subscription_status: string
          updated_at: string | null
          username: string | null
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          id: string
          phone?: string | null
          subscription_status?: string
          updated_at?: string | null
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          id?: string
          phone?: string | null
          subscription_status?: string
          updated_at?: string | null
          username?: string | null
        }
        Relationships: []
      }
      quiz_questions: {
        Row: {
          correct_answer: string
          created_at: string
          id: number
          lesson_id: number
          options: Json
          question: string
        }
        Insert: {
          correct_answer: string
          created_at?: string
          id?: number
          lesson_id: number
          options: Json
          question: string
        }
        Update: {
          correct_answer?: string
          created_at?: string
          id?: number
          lesson_id?: number
          options?: Json
          question?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_questions_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      real_world_applications: {
        Row: {
          created_at: string | null
          description: string
          difficulty_level: string
          id: number
          industry: string | null
          language: string
          learning_objectives: string[] | null
          sample_code: string | null
          title: string
          use_case: string | null
        }
        Insert: {
          created_at?: string | null
          description: string
          difficulty_level: string
          id?: number
          industry?: string | null
          language: string
          learning_objectives?: string[] | null
          sample_code?: string | null
          title: string
          use_case?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string
          difficulty_level?: string
          id?: number
          industry?: string | null
          language?: string
          learning_objectives?: string[] | null
          sample_code?: string | null
          title?: string
          use_case?: string | null
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          amount: number | null
          created_at: string
          end_date: string | null
          id: string
          plan_type: string
          start_date: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          amount?: number | null
          created_at?: string
          end_date?: string | null
          id?: string
          plan_type: string
          start_date?: string
          status: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number | null
          created_at?: string
          end_date?: string | null
          id?: string
          plan_type?: string
          start_date?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_ai_feedback: {
        Row: {
          ai_model: string | null
          code_snapshot: string | null
          concept_mastery: Json | null
          created_at: string | null
          feedback_text: string
          feedback_type: string
          follow_up_questions: string[] | null
          id: number
          improvement_suggestions: Json | null
          lesson_id: number
          user_id: string
        }
        Insert: {
          ai_model?: string | null
          code_snapshot?: string | null
          concept_mastery?: Json | null
          created_at?: string | null
          feedback_text: string
          feedback_type: string
          follow_up_questions?: string[] | null
          id?: number
          improvement_suggestions?: Json | null
          lesson_id: number
          user_id: string
        }
        Update: {
          ai_model?: string | null
          code_snapshot?: string | null
          concept_mastery?: Json | null
          created_at?: string | null
          feedback_text?: string
          feedback_type?: string
          follow_up_questions?: string[] | null
          id?: number
          improvement_suggestions?: Json | null
          lesson_id?: number
          user_id?: string
        }
        Relationships: []
      }
      user_lessons: {
        Row: {
          attempts: number
          completed: boolean
          created_at: string
          id: number
          last_attempted: string | null
          lesson_id: number
          score: number | null
          user_id: string
        }
        Insert: {
          attempts?: number
          completed?: boolean
          created_at?: string
          id?: number
          last_attempted?: string | null
          lesson_id: number
          score?: number | null
          user_id: string
        }
        Update: {
          attempts?: number
          completed?: boolean
          created_at?: string
          id?: number
          last_attempted?: string | null
          lesson_id?: number
          score?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_lessons_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      user_progress: {
        Row: {
          ai_interactions: number | null
          completion_time: unknown | null
          created_at: string | null
          current_code: string | null
          hints_used: number | null
          id: number
          last_active: string | null
          lesson_id: number
          mastery_level: number | null
          path_id: number | null
          struggle_points: Json | null
          user_id: string
        }
        Insert: {
          ai_interactions?: number | null
          completion_time?: unknown | null
          created_at?: string | null
          current_code?: string | null
          hints_used?: number | null
          id?: number
          last_active?: string | null
          lesson_id: number
          mastery_level?: number | null
          path_id?: number | null
          struggle_points?: Json | null
          user_id: string
        }
        Update: {
          ai_interactions?: number | null
          completion_time?: unknown | null
          created_at?: string | null
          current_code?: string | null
          hints_used?: number | null
          id?: number
          last_active?: string | null
          lesson_id?: number
          mastery_level?: number | null
          path_id?: number | null
          struggle_points?: Json | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_progress_path_id_fkey"
            columns: ["path_id"]
            isOneToOne: false
            referencedRelation: "learning_paths"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
