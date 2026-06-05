import styled, { css } from "styled-components";

import type { DocumentStatus } from "../../types/document";

const statusStyles: Record<DocumentStatus, ReturnType<typeof css>> = {
  pending: css`
    background: #f1f5f9;
    color: #475569;
  `,
  processing: css`
    background: #dbeafe;
    color: #1d4ed8;
  `,
  completed: css`
    background: #dcfce7;
    color: #15803d;
  `,
  failed: css`
    background: #fee2e2;
    color: #b91c1c;
  `,
};

export const StatusBadge = styled.span<{ $status: DocumentStatus }>`
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: capitalize;
  ${({ $status }) => statusStyles[$status]}
`;
