export const tokens = {
  color: {
    primary:      '#4F46E5',  // indigo-600
    primaryHover: '#4338CA',
    success:      '#16A34A',  // green-600
    warning:      '#CA8A04',  // amber-600
    danger:       '#DC2626',  // red-600
    surface:      '#FFFFFF',
    bg:           '#F8FAFC',  // slate-50
    border:       '#E2E8F0',  // slate-200
    text:         '#0F172A',  // slate-900
    textMuted:    '#64748B',  // slate-500
  },
  radius:  { sm: '6px', md: '10px', lg: '16px' },
  font:    { body: 'Inter, system-ui, sans-serif' },
  shadow:  { card: '0 1px 3px rgba(0,0,0,0.05)' },
} as const
