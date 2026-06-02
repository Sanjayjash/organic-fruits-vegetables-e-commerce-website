import clsx from 'clsx'

export default function Badge({ children, type = 'green', size = 'md' }) {
  const colors = {
    green: 'bg-primary-100 text-primary-700',
    orange: 'bg-accent-100 text-accent-700',
    red: 'bg-red-100 text-red-700',
    gray: 'bg-gray-100 text-gray-600',
    blue: 'bg-blue-100 text-blue-700',
  }
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-0.5 text-xs',
    lg: 'px-3 py-1 text-sm',
  }

  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full font-semibold',
        colors[type] || colors.green,
        sizes[size] || sizes.md
      )}
    >
      {children}
    </span>
  )
}
