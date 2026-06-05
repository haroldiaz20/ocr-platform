import type { Document } from "../../types/document";
import DocumentThumbnail from "./DocumentThumbnail";
import { StatusBadge } from "./StatusBadge";
import {
  Card,
  CardBody,
  CardHeader,
  ErrorMessage,
  ExtractedText,
  Filename,
  MetaRow,
  StatusMessage,
  Timestamp,
} from "./DocumentCard.styles";

interface DocumentCardProps {
  document: Document;
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function DocumentCard({ document }: DocumentCardProps) {
  const { metadata } = document;

  return (
    <Card>
      <DocumentThumbnail src={document.image_url} alt={document.filename} />
      <CardBody>
        <CardHeader>
          <Filename>{document.filename}</Filename>
          <StatusBadge $status={document.status}>{document.status}</StatusBadge>
        </CardHeader>

        {document.status === "completed" && document.extracted_text && (
          <ExtractedText>{document.extracted_text}</ExtractedText>
        )}

        {document.status === "failed" && document.error_message && (
          <ErrorMessage>{document.error_message}</ErrorMessage>
        )}

        {document.status === "processing" && (
          <StatusMessage $tone="info">Extracting text...</StatusMessage>
        )}

        {document.status === "pending" && (
          <StatusMessage>Uploaded — OCR not enabled yet</StatusMessage>
        )}

        {metadata && (
          <MetaRow>
            {metadata.language && <span>Language: {metadata.language}</span>}
            {metadata.confidence != null && (
              <span>Confidence: {Math.round(metadata.confidence * 100)}%</span>
            )}
            {metadata.page_count != null && <span>Pages: {metadata.page_count}</span>}
          </MetaRow>
        )}

        <Timestamp>Updated {formatDate(document.updated_at)}</Timestamp>
      </CardBody>
    </Card>
  );
}
