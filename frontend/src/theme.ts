export const theme = {
  colors: {
    text: '#1f2937',
    textMuted: '#64748b',
    danger: 'rgb(146, 18, 18)',
    accent: '#411986',
    accentSoft: '#ede9fe',
    outline: 'rgba(148, 163, 184, 0.26)',
    panelBorder: 'rgba(167, 243, 208, 0.32)',
  },
  surfaces: {
    input: 'rgba(255, 255, 255, 0.86)',
    panel:
      'linear-gradient(135deg, rgba(255, 255, 255, 0.88), rgba(244, 255, 250, 0.82))',
    page: 'radial-gradient(circle at top, rgba(167, 243, 208, 0.28), transparent 30%), radial-gradient(circle at right top, rgba(216, 180, 254, 0.22), transparent 34%), linear-gradient(180deg, #f7fdf9 0%, #f5f5ff 48%, #eef7f4 100%)',
  },
  shadows: {
    panel: '0 24px 56px rgba(125, 211, 192, 0.14)',
  },
  typography: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    lineHeight: 1.5,
    fontWeight: 400,
  },
} as const;
