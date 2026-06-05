import styled from "styled-components";

export const Dashboard = styled.div`
  min-height: 100vh;
`;

export const DashboardHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const DashboardHeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const DashboardMain = styled.main`
  max-width: 1100px;
  margin: 0 auto;
  padding: 2rem;
`;
