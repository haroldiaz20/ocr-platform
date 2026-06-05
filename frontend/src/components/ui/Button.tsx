import styled, { css } from "styled-components";
import { Link } from "react-router-dom";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "md" | "lg";

const buttonStyles = css<{ $variant?: ButtonVariant; $size?: ButtonSize }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: ${({ $size }) => ($size === "lg" ? "0.75rem 1.25rem" : "0.55rem 1rem")};
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid transparent;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  font: inherit;

  &:hover {
    text-decoration: none;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  ${({ $variant, theme }) =>
    $variant === "secondary"
      ? css`
          background: ${theme.colors.surface};
          color: ${theme.colors.text};
          border-color: ${theme.colors.borderStrong};
        `
      : css`
          background: ${theme.colors.primary};
          color: #fff;

          &:hover:not(:disabled) {
            background: ${theme.colors.primaryHover};
          }
        `}
`;

export const Button = styled.button<{ $variant?: ButtonVariant; $size?: ButtonSize }>`
  ${buttonStyles}
`;

export const ButtonLink = styled(Link)<{ $variant?: ButtonVariant; $size?: ButtonSize }>`
  ${buttonStyles}
`;

export const LogoLink = styled(Link)`
  font-weight: 700;
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;

  &:hover {
    text-decoration: none;
  }
`;

export const Muted = styled.span`
  color: ${({ theme }) => theme.colors.muted};
`;

export const ErrorText = styled.p`
  color: ${({ theme }) => theme.colors.error};
  margin: 0;
  font-size: 0.9rem;
`;

export const PageCenter = styled.div`
  min-height: 100vh;
  display: grid;
  place-items: center;
`;
