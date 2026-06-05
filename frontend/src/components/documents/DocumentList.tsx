import type { Document } from "../../types/document";
import { ErrorText, Muted } from "../ui";
import DocumentCard from "./DocumentCard";
import { DocumentGrid, EmptyState } from "./DocumentList.styles";

interface DocumentListProps {
  documents: Document[];
  loading: boolean;
  error: string | null;
}

export default function DocumentList({ documents, loading, error }: DocumentListProps) {
  if (loading) {
    return (
      <EmptyState>
        <Muted>Loading documents...</Muted>
      </EmptyState>
    );
  }

  if (error) {
    return <ErrorText>{error}</ErrorText>;
  }

  if (documents.length === 0) {
    return (
      <EmptyState>
        <p>No documents yet.</p>
        <Muted as="p">Upload will be available in a future release.</Muted>
      </EmptyState>
    );
  }

  return (
    <DocumentGrid>
      {documents.map((document) => (
        <DocumentCard key={document.id} document={document} />
      ))}
    </DocumentGrid>
  );
}
