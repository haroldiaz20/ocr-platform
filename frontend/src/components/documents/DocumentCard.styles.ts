import styled from "styled-components";

export const Card = styled.article`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

export const Thumbnail = styled.img`
  width: 100%;
  height: 220px;
  object-fit: contain;
  padding: 0.75rem;
  background: #eef2f6;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const CardBody = styled.div`
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  flex: 1;
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
`;

export const Filename = styled.h3`
  margin: 0;
  font-size: 0.95rem;
  font-weight: 600;
  word-break: break-word;
`;

export const ExtractedText = styled.pre`
  margin: 0;
  font-family: inherit;
  font-size: 0.85rem;
  line-height: 1.45;
  color: ${({ theme }) => theme.colors.lead};
  white-space: pre-wrap;
  word-break: break-word;
  max-height: 120px;
  overflow: hidden;
`;

export const ErrorMessage = styled.p`
  margin: 0;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.error};
`;

export const MetaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.muted};
`;

export const Timestamp = styled.p`
  margin: 0;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.muted};
`;

export const StatusMessage = styled.p<{ $tone?: "muted" | "info" }>`
  margin: 0;
  font-size: 0.85rem;
  color: ${({ $tone, theme }) =>
    $tone === "info" ? "#1d4ed8" : theme.colors.muted};
`;
