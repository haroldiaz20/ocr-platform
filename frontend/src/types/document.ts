export type DocumentStatus = "pending" | "processing" | "completed" | "failed";

export interface DocumentMetadata {
  language?: string;
  confidence?: number;
  page_count?: number;
}

export interface Document {
  id: string;
  filename: string;
  image_url: string;
  status: DocumentStatus;
  extracted_text: string | null;
  error_message: string | null;
  metadata: DocumentMetadata | null;
  created_at: string;
  updated_at: string;
}

export interface DocumentListResponse {
  documents: Document[];
  total: number;
}
