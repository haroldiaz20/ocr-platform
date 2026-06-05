import { useCallback, useEffect, useState } from "react";

import DocumentList from "../components/documents/DocumentList";
import {
  DashboardTitleRow,
  DocumentCount,
} from "../components/documents/DocumentList.styles";
import UploadZone from "../components/documents/UploadZone";
import {
  Dashboard,
  DashboardHeader,
  DashboardHeaderRight,
  DashboardMain,
} from "../components/layout/DashboardLayout";
import { Button, LogoLink, Muted } from "../components/ui";
import { useAuth } from "../context/AuthContext";
import { apiFetch, ApiError } from "../lib/api";
import type { Document, DocumentListResponse } from "../types/document";

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [documents, setDocuments] = useState<Document[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDocuments = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await apiFetch<DocumentListResponse>("/api/documents");
      setDocuments(data.documents);
      setTotal(data.total);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load documents");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDocuments();
  }, [loadDocuments]);

  function handleUploaded(document: Document) {
    setDocuments((prev) => [document, ...prev]);
    setTotal((prev) => prev + 1);
  }

  return (
    <Dashboard>
      <DashboardHeader>
        <LogoLink to="/dashboard">OCR Platform</LogoLink>
        <DashboardHeaderRight>
          <Muted>{user?.email}</Muted>
          <Button type="button" $variant="secondary" onClick={logout}>
            Log out
          </Button>
        </DashboardHeaderRight>
      </DashboardHeader>

      <DashboardMain>
        <DashboardTitleRow>
          <div>
            <h1>Dashboard</h1>
            <Muted as="p">Welcome back, {user?.name ?? user?.email}</Muted>
          </div>
          {!loading && !error && <DocumentCount>{total} documents</DocumentCount>}
        </DashboardTitleRow>

        <UploadZone onUploaded={handleUploaded} />

        <DocumentList documents={documents} loading={loading} error={error} />
      </DashboardMain>
    </Dashboard>
  );
}
