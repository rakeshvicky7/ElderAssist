/* ------------------------------------------------------------------
   Chart theme.
   The categorical trio below was validated with the dataviz palette
   checker (light surface, all-pairs): lightness band, chroma floor,
   CVD separation, normal-vision floor and 3:1 contrast all pass.
   Do not add a fourth categorical hue without re-running that check —
   orange/red pairs fail the normal-vision floor.
   ------------------------------------------------------------------ */

export const CATEGORICAL = ['#00918A', '#CE7018', '#6D5BD0'] as const

/** Single-hue ramp for magnitude. Light → dark. */
export const SEQUENTIAL = [
  '#D3ECE8',
  '#A6D8D1',
  '#6FBDB4',
  '#3D9E94',
  '#1E8079',
  '#146560',
  '#0F4C4A',
] as const

/** Reserved. Always shipped with a text label, never colour alone. */
export const STATUS = {
  good: '#1B7F4C',
  warning: '#CE7018',
  critical: '#C0392B',
  neutral: '#6B7F7D',
} as const

export const AXIS = {
  tick: { fill: '#6B7F7D', fontSize: 12, fontFamily: 'Plus Jakarta Sans, sans-serif' },
  line: '#E8E0D3',
  grid: '#EFE9DE',
}

export const TOOLTIP_STYLE = {
  background: '#fff',
  border: '1px solid #E8E0D3',
  borderRadius: '12px',
  boxShadow: '0 18px 40px -18px rgba(14,27,26,.3)',
  fontFamily: 'Plus Jakarta Sans, sans-serif',
  fontSize: '13px',
  padding: '10px 12px',
}
