export const theme = {
  colors: {
    text: "#0f172a",
    muted: "#64748b",
    lead: "#475569",
    primary: "#2563eb",
    primaryHover: "#1d4ed8",
    error: "#dc2626",
    background: "#f8fafc",
    surface: "#ffffff",
    border: "#e2e8f0",
    borderStrong: "#cbd5e1",
  },
  fonts: {
    body: 'Inter, system-ui, -apple-system, sans-serif',
  },
  radii: {
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
  },
  shadows: {
    card: "0 10px 30px rgba(15, 23, 42, 0.06)",
  },
} as const;

export type Theme = typeof theme;
