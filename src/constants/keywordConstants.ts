export const VARIABLE_KEYWORDS = ['var'] as const
export const PUBLIC_KEYWORDS = ['true', 'false'] as const
export const KEYWORDS = [...VARIABLE_KEYWORDS, ...PUBLIC_KEYWORDS] as const
