// Phase 15.4: Centralized Enterprise UI Design Tokens
export const ENTERPRISE_TOKENS = {
  colors: {
    brand: {
      primary: '#f59e0b',      // Amber 500
      primaryDark: '#d97706',  // Amber 600
      accent: '#ea580c',       // Orange 600
      accentLight: '#ffedd5',  // Orange 100
    },
    slate: {
      950: '#020617',          // Deep Background Dark
      900: '#0f172a',          // Card/Sidebar Background
      800: '#1e293b',          // Borders Dark
      100: '#f1f5f9',          // Light Neutral
      50:  '#f8fafc',          // Workspace Background
    },
    status: {
      success: '#10b981',
      warning: '#f59e0b',
      danger:  '#ef4444',
      info:    '#3b82f6',
    }
  },
  radius: {
    sm: '0.375rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    '2xl': '1.5rem',
    full: '9999px',
  },
  shadows: {
    card: '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
    cardHover: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
    glowOrange: '0 10px 25px -5px rgba(234, 88, 12, 0.25)',
  }
};