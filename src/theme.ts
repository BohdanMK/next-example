'use client';
import { createTheme } from '@mui/material/styles';
import { transform } from 'zod';

// ─── Brand tokens ─────────────────────────────────────────────────────────────
// Replace these with your actual design colors.
const brand = {
  primary:   '#2e7d32',
  primaryLt: '#60ad5e',
  primaryDk: '#005005',
  accent:    '#ff6f00',
  accentLt:  '#ffa040',
  accentDk:  '#c43e00',
} as const;
// ─────────────────────────────────────────────────────────────────────────────

const theme = createTheme({
  // ── Color schemes (light / dark) ──────────────────────────────────────────
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main:         brand.primary,
          light:        brand.primaryLt,
          dark:         brand.primaryDk,
          contrastText: '#fff',
        },
        secondary: {
          main:         brand.accent,
          light:        brand.accentLt,
          dark:         brand.accentDk,
          contrastText: '#fff',
        },
        background: {
          default: '#f5f5f5',
          paper:   '#ffffff',
        },
        text: {
          primary:   '#171717',
          secondary: '#888888',
        },
        AppBar: {
          defaultBg: '#ffffff',
        },
      },
    },
    dark: {
      palette: {
        primary: {
          main:         brand.primaryLt,
          light:        '#91df8b',
          dark:         brand.primary,
          contrastText: '#000',
        },
        secondary: {
          main:         brand.accentLt,
          light:        '#ffd180',
          dark:         brand.accentDk,
          contrastText: '#000',
        },
        background: {
          default: '#0a0a0a',
          paper:   '#1a1a2e',
        },
        text: {
          primary:   '#ededed',
          secondary: '#aaaaaa',
        },
        AppBar: {
          defaultBg: '#1a1a2e',
        },
      },
    },
  },

  // ── Typography ────────────────────────────────────────────────────────────
  typography: {
    fontFamily: 'var(--font-roboto)',
    h4:     { fontSize: '1.5rem',   fontWeight: 600, lineHeight: 1.4 },
    h5:     { fontSize: '1.25rem',  fontWeight: 600, lineHeight: 1.45 },
    h6:     { fontSize: '1rem',     fontWeight: 600, lineHeight: 1.5 },
    body1:  { fontSize: '1rem',     fontWeight: 400, lineHeight: 1.5 },
    body2:  { fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.43 },
    button: { textTransform: 'none', fontWeight: 500 },
    caption:{ fontSize: '0.75rem',  lineHeight: 1.66 },
  },

  // ── Global shape ──────────────────────────────────────────────────────────
  shape: { borderRadius: 8 },

  // ── Component overrides ───────────────────────────────────────────────────
  components: {
    // Button
    MuiButton: {
      defaultProps: {
        disableElevation: true,
        variant: 'contained',
      },
      styleOverrides: {
        root: { borderRadius: 8, padding: '10px 24px' },
        sizeLarge: { padding: '12px 28px', fontSize: '1rem' },
        sizeSmall: { padding: '6px 16px',  fontSize: '0.8125rem' },
      },
    },

    // TextField
    MuiTextField: {
      defaultProps: { variant: 'outlined', size: 'medium' },
      styleOverrides: {
        root: { borderRadius: 8 },
      },
    },

    // OutlinedInput (inherits border-radius for TextField)
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 8 },
      },
    },

    // AppBar
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'default' },
      styleOverrides: {
        root: ({ theme }) => ({
          borderBottom: `1px solid ${theme.palette.divider}`,
        }),
      },
    },

    // Paper — used by tables, modals, cards
    MuiPaper: {
      defaultProps: { elevation: 2 },
      styleOverrides: {
        root: { borderRadius: 8 },
        // tone down the harsh black border currently in customWrapper.modal.tsx
        elevation24: ({ theme }) => ({
          border: `1px solid ${theme.palette.divider}`,
        }),
      },
    },

    // Table
    MuiTableContainer: {
      styleOverrides: { root: { borderRadius: 8 } },
    },
    MuiTableHead: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: theme.palette.background.default,
        }),
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: ({ theme }) => ({
          fontWeight: 600,
          color: theme.palette.text.primary,
        }),
      },
    },

    // IconButton — match global border-radius
    MuiIconButton: {
      styleOverrides: {
        root: {
          transition: 'transform 0.2s ease',
          '&:hover': {
            backgroundColor: 'transparent',
            transform: 'scale(1.2)',
          },
        },
      },
    },

    // FormLabel — used heavily in ingredient/recipe forms
    MuiFormLabel: {
      styleOverrides: { root: { fontWeight: 500 } },
    },

    // Select
    MuiSelect: {
      styleOverrides: {
        root: { borderRadius: 8 },
      },
    },

    // Skeleton — wave is nicer than pulse
    MuiSkeleton: {
      defaultProps: { animation: 'wave' },
      styleOverrides: {
        rectangular: { borderRadius: 8 },
      },
    },
  },
});

export default theme;
