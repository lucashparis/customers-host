'use client'

import * as React from 'react'
import dynamic from 'next/dynamic'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { makeCustomerSchema, type CustomerFormValues } from '@/lib/customer-schema'
import { maskPhone } from '@/lib/masks'
import { UFS } from '@/lib/ufs'
import type { Address } from '@/types/address-remote'

const CepField = dynamic(() => import('./remote-cep-field').then((m) => m.CepField), {
  ssr: false,
  loading: () => (
    <div className="grid gap-1.5">
      <div className="h-4 w-10 animate-pulse rounded bg-muted" />
      <div className="h-10 w-full animate-pulse rounded-md bg-muted" />
    </div>
  ),
})

export const emptyCustomer: CustomerFormValues = {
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

interface CustomerFormProps {
  defaultValues?: CustomerFormValues
  existingEmails?: string[]
  onSubmit: (values: CustomerFormValues) => void
  onCancel?: () => void
  submitLabel?: string
}

export function CustomerForm({
  defaultValues = emptyCustomer,
  existingEmails = [],
  onSubmit,
  onCancel,
  submitLabel = 'Salvar',
}: CustomerFormProps) {
  const schema = React.useMemo(() => makeCustomerSchema(existingEmails), [existingEmails])
  const form = useForm<CustomerFormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  })

  function handleAddressFound(addr: Address) {
    form.setValue('cep', addr.cep, { shouldValidate: true })
    form.setValue('logradouro', addr.logradouro)
    form.setValue('bairro', addr.bairro, { shouldValidate: true })
    form.setValue('cidade', addr.cidade, { shouldValidate: true })
    form.setValue('estado', addr.estado, { shouldValidate: true })
    form.setFocus('numero')
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
        <FormField
          control={form.control}
          name="nome"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome *</FormLabel>
              <FormControl>
                <Input autoComplete="name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>E-mail *</FormLabel>
              <FormControl>
                <Input type="email" autoComplete="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="telefone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Telefone *</FormLabel>
              <FormControl>
                <Input
                  inputMode="tel"
                  placeholder="(11) 90000-0000"
                  autoComplete="tel"
                  {...field}
                  onChange={(e) => field.onChange(maskPhone(e.target.value))}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="cep"
          render={({ field }) => (
            <FormItem>
              <CepField
                value={field.value}
                onChange={field.onChange}
                onAddressFound={handleAddressFound}
              />
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-[1fr_120px]">
          <FormField
            control={form.control}
            name="logradouro"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Logradouro</FormLabel>
                <FormControl>
                  <Input autoComplete="address-line1" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="numero"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Número *</FormLabel>
                <FormControl>
                  <Input inputMode="numeric" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="complemento"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Complemento</FormLabel>
              <FormControl>
                <Input placeholder="Apto, bloco, sala..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="bairro"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bairro *</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
          <FormField
            control={form.control}
            name="cidade"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Cidade *</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="estado"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Estado *</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="UF" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {UFS.map((uf) => (
                      <SelectItem key={uf.value} value={uf.value}>
                        {uf.value} — {uf.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          {onCancel ? (
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
          ) : null}
          <Button type="submit">{submitLabel}</Button>
        </div>
      </form>
    </Form>
  )
}
