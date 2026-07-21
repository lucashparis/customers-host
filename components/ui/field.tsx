import * as React from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

export type FieldProps = {
  label: string
  id: string
  value: string
  onChange: (value: string) => void
  description?: React.ReactNode
  error?: string | null
  endAdornment?: React.ReactNode
} & Omit<React.ComponentProps<typeof Input>, 'value' | 'onChange' | 'id'>

/**
 * Campo de formulario composto (Label + Input + descricao/erro opcionais).
 * Primitivo reutilizavel: o host o consome no cadastro e o address-remote
 * o consome no CepField, evitando remontar o mesmo markup em cada lugar.
 */
export const Field = React.forwardRef<HTMLInputElement, FieldProps>(
  (
    { label, id, value, onChange, description, error, endAdornment, className, ...props },
    ref,
  ) => {
    const describedBy = error
      ? `${id}-error`
      : description
        ? `${id}-description`
        : undefined

    return (
      <div className="grid gap-1.5">
        <Label htmlFor={id}>{label}</Label>
        <div className="relative">
          <Input
            id={id}
            ref={ref}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={cn(
              endAdornment && 'pr-9',
              error && 'border-destructive focus-visible:ring-destructive',
              className,
            )}
            {...props}
          />
          {endAdornment ? (
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {endAdornment}
            </span>
          ) : null}
        </div>
        {error ? (
          <p id={`${id}-error`} className="text-xs text-destructive">
            {error}
          </p>
        ) : description ? (
          <p id={`${id}-description`} className="text-xs text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
    )
  },
)
Field.displayName = 'Field'
