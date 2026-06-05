import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import styled from "styled-components";

import { ApiError, apiUpload } from "../../lib/api";
import type { Document } from "../../types/document";
import { Button, ErrorText, Muted } from "../ui";

const Zone = styled.div<{ $dragging: boolean }>`
  margin-top: 1.5rem;
  padding: 2rem;
  border: 2px dashed
    ${({ $dragging, theme }) => ($dragging ? theme.colors.primary : theme.colors.borderStrong)};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ $dragging, theme }) => ($dragging ? "#eff6ff" : theme.colors.surface)};
  text-align: center;
  transition: border-color 0.15s, background 0.15s;
`;

const HiddenInput = styled.input`
  display: none;
`;

const Actions = styled.div`
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 1rem;
`;

interface UploadZoneProps {
  onUploaded: (document: Document) => void;
}

const ACCEPT = "image/jpeg,image/png,image/webp,image/gif";

export default function UploadZone({ onUploaded }: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function uploadFile(file: File) {
    setError(null);
    setUploading(true);

    try {
      const document = await apiUpload<Document>("/api/documents", file);
      onUploaded(document);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  function handleFiles(files: FileList | null) {
    const file = files?.[0];
    if (file) {
      void uploadFile(file);
    }
  }

  function onInputChange(event: ChangeEvent<HTMLInputElement>) {
    handleFiles(event.target.files);
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    handleFiles(event.dataTransfer.files);
  }

  return (
    <Zone
      $dragging={dragging}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
    >
      <strong>Upload a document image</strong>
      <Muted as="p">JPEG, PNG, WebP, or GIF — max 10 MB. OCR processing is not run yet.</Muted>
      <Actions>
        <Button
          type="button"
          $variant="primary"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
        >
          {uploading ? "Uploading..." : "Choose file"}
        </Button>
      </Actions>
      <HiddenInput
        ref={inputRef}
        type="file"
        accept={ACCEPT}
        onChange={onInputChange}
        disabled={uploading}
      />
      {error && <ErrorText style={{ marginTop: "1rem" }}>{error}</ErrorText>}
    </Zone>
  );
}
