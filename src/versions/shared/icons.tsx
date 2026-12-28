import type { SVGProps } from 'react'

export type EngIconName =
  | 'brackets'
  | 'branch'
  | 'merge'
  | 'commit'
  | 'terminal'
  | 'database'
  | 'cpu'
  | 'layers'
  | 'api'
  | 'shield'
  | 'bug'
  | 'pipeline'
  | 'cloud'
  | 'server'
  | 'package'
  | 'workflow'
  | 'diff'
  | 'key'

interface EngIconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: EngIconName
  size?: number
  strokeWidth?: number
}

const PATHS: Record<EngIconName, string> = {
  brackets: 'M8 4H5a2 2 0 0 0-2 2v3a2 2 0 0 1-2 2 2 2 0 0 1 2 2v3a2 2 0 0 0 2 2h3M16 4h3a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2 2 2 0 0 0-2 2v3a2 2 0 0 1-2 2h-3',
  branch: 'M6 3v12a3 3 0 0 0 3 3h6M6 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 8v7',
  merge: 'M6 3v6a3 3 0 0 0 3 3h6M6 6a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 9v6',
  commit: 'M1 12h7M16 12h7M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  terminal: 'M3 4h18v16H3zM7 9l3 3-3 3M13 15h4',
  database: 'M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3ZM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  cpu: 'M7 7h10v10H7zM10 10h4v4h-4zM9 1v6M15 1v6M9 17v6M15 17v6M1 9h6M1 15h6M17 9h6M17 15h6',
  layers: 'M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  api: 'M8 4c-2 0-2 1.5-3.5 1.5S3 4 3 6v3c0 1.5-1 2-1 3s1 1.5 1 3v3c0 2 .5 1.5 1.5 1.5S6 20 8 20M16 4c2 0 2 1.5 3.5 1.5S21 4 21 6v3c0 1.5 1 2 1 3s-1 1.5-1 3v3c0 2-.5 1.5-1.5 1.5S18 20 16 20M10 9l-2 3 2 3M14 9l2 3-2 3',
  shield: 'M12 2 3 6v5c0 5.5 3.8 9.6 9 11 5.2-1.4 9-5.5 9-11V6l-9-4ZM9 12l2 2 4-4',
  bug: 'M8 7a4 4 0 0 1 8 0v2H8V7ZM3 10h18M5 14h14M12 9v11M6 7 3 4M18 7l3-3M5 17l-2 3M19 17l2 3',
  pipeline: 'M3 6h7M14 6h7M3 18h7M14 18h7M10 6a4 4 0 0 1 4 4v0a4 4 0 0 0 4 4M10 18a4 4 0 0 0 4-4M12 10v4',
  cloud: 'M6 18a4 4 0 0 1-.5-7.97A6 6 0 0 1 17.3 9.2 3.5 3.5 0 0 1 18 18H6Z',
  server: 'M3 3h18v7H3zM3 14h18v7H3zM7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6',
  package: 'M12 2 3 7v10l9 5 9-5V7l-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
  workflow: 'M4 4h6v6H4zM14 14h6v6h-6zM7 10v7h7M14 10V7h3',
  diff: 'M4 3h16v18H4zM8 8h8M12 4v8M8 16h8',
  key: 'M14 8a5 5 0 1 0 4 8l3 3-2 2-3-3a5 5 0 0 0-7-7M14 8l3-3M17 5l2 2',
}

/** Geometric software-engineering glyph, drawn in currentColor. */
export function EngIcon({ name, size = 24, strokeWidth = 1.75, ...rest }: EngIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path d={PATHS[name]} />
    </svg>
  )
}
