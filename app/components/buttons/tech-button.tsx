import type { ButtonHTMLAttributes, ReactNode } from 'react'

type TechButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: 'default' | 'danger'
  size?: 'sm' | 'md'
}

const sizeClasses = {
  sm: 'h-7 min-w-[52px] px-2 text-[9px] tracking-[0.14em]',
  md: 'h-9 min-w-[80px] px-3.5 text-[10px] tracking-[0.16em]'
}

export function TechButton({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  ...props
}: TechButtonProps): React.JSX.Element {
  const isDanger = variant === 'danger'

  return (
    <button
      type="button"
      className={`tech-button group relative inline-flex items-center justify-center font-mono uppercase transition-opacity hover:opacity-90 active:opacity-75 disabled:cursor-not-allowed disabled:opacity-40 ${sizeClasses[size]} ${className}`}
      {...props}
    >
      <span
        className={`tech-button-pattern absolute inset-0 ${isDanger ? 'tech-button-pattern-danger' : ''}`}
        aria-hidden
      />

      <span
        className={`tech-bracket tech-bracket-tl ${isDanger ? 'tech-bracket-danger' : ''}`}
        aria-hidden
      />
      <span
        className={`tech-bracket tech-bracket-tr ${isDanger ? 'tech-bracket-danger' : ''}`}
        aria-hidden
      />
      <span
        className={`tech-bracket tech-bracket-bl ${isDanger ? 'tech-bracket-danger' : ''}`}
        aria-hidden
      />
      <span
        className={`tech-bracket tech-bracket-br ${isDanger ? 'tech-bracket-danger' : ''}`}
        aria-hidden
      />

      <span
        className={`relative z-10 flex items-center justify-center gap-1 font-medium ${
          isDanger ? 'text-red-300' : 'text-white/90'
        }`}
      >
        {children}
      </span>
    </button>
  )
}
