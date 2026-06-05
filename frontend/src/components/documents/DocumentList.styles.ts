import styled from "styled-components";

export const DocumentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.25rem;
  margin-top: 1.5rem;
`;

export const EmptyState = styled.div`
  margin-top: 1.5rem;
  padding: 2rem;
  text-align: center;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px dashed ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radii.md};
  color: ${({ theme }) => theme.colors.muted};
`;

export const UploadPlaceholder = styled.div`
  margin-top: 1.5rem;
  padding: 1.25rem 1.5rem;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px dashed ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radii.md};
  color: ${({ theme }) => theme.colors.muted};
  text-align: center;

  strong {
    display: block;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 0.25rem;
  }
`;

export const DashboardTitleRow = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
`;

export const DocumentCount = styled.span`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.muted};
`;
