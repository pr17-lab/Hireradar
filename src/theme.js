import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#d94f1e',
      dark: '#b83f14',
      contrastText: '#ffffff'
    },
    background: {
      default: '#faf9f6',
      paper: '#ffffff'
    },
    text: {
      primary: '#181816',
      secondary: '#5c5952'
    },
    divider: '#e2dfd7'
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 500 }
  },
  shape: {
    borderRadius: 4
  }
});

export const MONO_FONT = "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

export const STATUS_COLORS = {
  Saved: { bg: '#f1f0ec', fg: '#4a4740' },
  Applied: { bg: '#eef2f6', fg: '#2c4c6e' },
  Interview: { bg: '#fdf3e7', fg: '#9a4d09' },
  Offer: { bg: '#eaf5ee', fg: '#1e6338' },
  Rejected: { bg: '#f9ecec', fg: '#8c2626' }
};