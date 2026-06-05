import styled from "styled-components";

export const AuthPage = styled.div`
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 2rem;
`;

export const AuthCard = styled.div`
  width: 100%;
  max-width: 420px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  padding: 2rem;
  box-shadow: ${({ theme }) => theme.shadows.card};

  h1 {
    margin: 1rem 0 0.25rem;
    font-size: 1.75rem;
  }
`;

export const AuthForm = styled.form`
  display: grid;
  gap: 1rem;
  margin-top: 1.5rem;

  label {
    display: grid;
    gap: 0.35rem;
    font-size: 0.9rem;
    font-weight: 600;
  }

  input {
    padding: 0.65rem 0.75rem;
    border: 1px solid ${({ theme }) => theme.colors.borderStrong};
    border-radius: ${({ theme }) => theme.radii.sm};
    font: inherit;
  }
`;

export const AuthFooter = styled.p`
  margin-top: 1.25rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.muted};
`;
