import { useEffect, useState } from "react";
import styled from "styled-components";

import { getToken, isProtectedDocumentUrl } from "../../lib/api";
import { Thumbnail } from "./DocumentCard.styles";

const ThumbnailPlaceholder = styled.div`
  width: 100%;
  height: 220px;
  display: grid;
  place-items: center;
  background: #eef2f6;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.85rem;
`;

interface DocumentThumbnailProps {
  src: string;
  alt: string;
}

export default function DocumentThumbnail({ src, alt }: DocumentThumbnailProps) {
  const [resolvedSrc, setResolvedSrc] = useState<string | null>(
    isProtectedDocumentUrl(src) ? null : src,
  );

  useEffect(() => {
    if (!isProtectedDocumentUrl(src)) {
      setResolvedSrc(src);
      return;
    }

    let objectUrl: string | null = null;
    let cancelled = false;
    const token = getToken();

    async function load() {
      try {
        const response = await fetch(src, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        if (!response.ok) {
          throw new Error("Failed to load preview");
        }
        const blob = await response.blob();
        objectUrl = URL.createObjectURL(blob);
        if (!cancelled) {
          setResolvedSrc(objectUrl);
        }
      } catch {
        if (!cancelled) {
          setResolvedSrc(null);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [src]);

  if (!resolvedSrc) {
    return <ThumbnailPlaceholder>Loading preview...</ThumbnailPlaceholder>;
  }

  return <Thumbnail src={resolvedSrc} alt={alt} loading="lazy" />;
}
