import type { ReactNode } from 'react'

interface Props {
  onClick: () => void
  ariaLabel: string
  className?: string
  children: ReactNode
  variant?: 'default' | 'primary' | 'danger'
}

const variantClasses: Record<NonNullable<Props['variant']>, string> = {
  default: 'bg-surface-container hover:bg-surface-bright text-on-surface shadow-inner border border-white/5',
  primary: 'bg-gradient-to-br from-primary to-primary-container text-on-primary shadow-[0_10px_30px_rgba(233,69,96,0.4)] relative overflow-hidden group',
  danger: 'bg-surface-container hover:bg-surface-bright text-error hover:text-error-container shadow-inner border border-white/5',
}

export default function ActionButton({ onClick, ariaLabel, className = '', children, variant = 'default' }: Props) {
  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel}
      className={`flex flex-col items-center justify-center gap-2 rounded-2xl duration-300 active:scale-[0.93] cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${variantClasses[variant]} ${className}`}
    >
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" aria-hidden="true" />
      )}
      {children}
    </button>
  )
}
