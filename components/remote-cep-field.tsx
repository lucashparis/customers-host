'use client'

import * as React from 'react'
import { getFederation } from '@/lib/federation'
import type { CepFieldProps } from '@/types/address-remote'

interface CepFieldHandle {
  update: (props: CepFieldProps) => void
  unmount: () => void
}
type MountFn = (container: HTMLElement, props: CepFieldProps) => CepFieldHandle

export function CepField(props: CepFieldProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const handleRef = React.useRef<CepFieldHandle | null>(null)
  const propsRef = React.useRef(props)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    let cancelled = false
    let handle: CepFieldHandle | null = null

    getFederation()
      .loadRemote<{ default: MountFn }>('address/mountCepField')
      .then((mod) => {
        if (cancelled || !containerRef.current || !mod?.default) return
        handle = mod.default(containerRef.current, propsRef.current)
        handleRef.current = handle
      })
      .catch((e: unknown) => {
        setError(e instanceof Error ? e.message : String(e))
      })

    return () => {
      cancelled = true
      handle?.unmount()
      handleRef.current = null
    }
  }, [])

  // Mantem a ref com os props mais recentes (para o mount assincrono acima ler)
  // e propaga updates para o remote ja montado. Feito em effect, nao no render,
  // para respeitar as Rules of React e permitir a otimizacao do React Compiler.
  React.useEffect(() => {
    propsRef.current = props
    handleRef.current?.update(props)
  })

  if (error) {
    return (
      <div className="rounded-md border border-destructive/40 bg-destructive/5 p-3 text-xs text-destructive">
        Não foi possível carregar o campo de CEP remoto. Verifique se o{' '}
        <strong>address-remote</strong> está no ar em :5001. ({error})
      </div>
    )
  }

  return <div ref={containerRef} />
}
