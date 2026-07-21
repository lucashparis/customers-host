'use client'

import * as React from 'react'
import dynamic from 'next/dynamic'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/field'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Address } from '@/types/address-remote'

const CepField = dynamic(
  () => import('./remote-cep-field').then((m) => m.CepField),
  {
    ssr: false,
    loading: () => (
      <div className="grid gap-1.5">
        <div className="h-4 w-10 animate-pulse rounded bg-muted" />
        <div className="h-10 w-full animate-pulse rounded-md bg-muted" />
      </div>
    ),
  },
)

interface CustomerData {
  nome: string
  email: string
  telefone: string
  cep: string
  logradouro: string
  numero: string
  complemento: string
  bairro: string
  cidade: string
  estado: string
}

const initial: CustomerData = {
  nome: '',
  email: '',
  telefone: '',
  cep: '',
  logradouro: '',
  numero: '',
  complemento: '',
  bairro: '',
  cidade: '',
  estado: '',
}

function maskPhone(value: string): string {
  const d = value.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export function CustomerForm() {
  const [data, setData] = React.useState<CustomerData>(initial)
  const [submitted, setSubmitted] = React.useState<CustomerData | null>(null)
  const numeroRef = React.useRef<HTMLInputElement>(null)

  function set<K extends keyof CustomerData>(key: K, value: CustomerData[K]) {
    setData((prev) => ({ ...prev, [key]: value }))
  }

  function handleAddressFound(addr: Address) {
    setData((prev) => ({
      ...prev,
      cep: addr.cep,
      logradouro: addr.logradouro,
      bairro: addr.bairro,
      cidade: addr.cidade,
      estado: addr.estado,
    }))
    numeroRef.current?.focus()
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(data)
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Dados pessoais</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Field
            label="Nome"
            id="nome"
            value={data.nome}
            onChange={(v) => set('nome', v)}
            autoComplete="name"
            required
          />
          <Field
            label="E-mail"
            id="email"
            type="email"
            value={data.email}
            onChange={(v) => set('email', v)}
            autoComplete="email"
            required
          />
          <Field
            label="Telefone"
            id="telefone"
            inputMode="tel"
            placeholder="(11) 90000-0000"
            value={data.telefone}
            onChange={(v) => set('telefone', maskPhone(v))}
            autoComplete="tel"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Endereço</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <CepField
            value={data.cep}
            onChange={(v) => set('cep', v)}
            onAddressFound={handleAddressFound}
          />

          <div className="grid gap-4 sm:grid-cols-[1fr_120px]">
            <Field
              label="Logradouro"
              id="logradouro"
              value={data.logradouro}
              onChange={(v) => set('logradouro', v)}
              autoComplete="address-line1"
            />
            <Field
              label="Número"
              id="numero"
              inputMode="numeric"
              ref={numeroRef}
              value={data.numero}
              onChange={(v) => set('numero', v)}
            />
          </div>

          <Field
            label="Complemento"
            id="complemento"
            value={data.complemento}
            onChange={(v) => set('complemento', v)}
            placeholder="Apto, bloco, sala..."
          />
          <Field
            label="Bairro"
            id="bairro"
            value={data.bairro}
            onChange={(v) => set('bairro', v)}
          />

          <div className="grid gap-4 sm:grid-cols-[1fr_100px]">
            <Field
              label="Cidade"
              id="cidade"
              value={data.cidade}
              onChange={(v) => set('cidade', v)}
            />
            <Field
              label="Estado"
              id="estado"
              maxLength={2}
              value={data.estado}
              onChange={(v) => set('estado', v.toUpperCase())}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center gap-3">
        <Button type="submit">Cadastrar cliente</Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            setData(initial)
            setSubmitted(null)
          }}
        >
          Limpar
        </Button>
      </div>

      {submitted && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Payload do cadastro</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="overflow-x-auto rounded-md border bg-muted p-4 text-xs">
              {JSON.stringify(submitted, null, 2)}
            </pre>
          </CardContent>
        </Card>
      )}
    </form>
  )
}
