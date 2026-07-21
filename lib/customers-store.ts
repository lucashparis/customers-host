import * as React from 'react'
import type { CustomerFormValues } from '@/lib/customer-schema'

export interface Customer extends CustomerFormValues {
  id: string
}

// Store mockado em memoria (POC): sobrevive a navegacao client-side na sessao
// (o modulo e singleton) e zera no reload. Nao e persistencia real.
let customers: Customer[] = []
const listeners = new Set<() => void>()

function emit() {
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot() {
  return customers
}

export function addCustomer(data: CustomerFormValues): Customer {
  const customer: Customer = { ...data, id: crypto.randomUUID() }
  customers = [...customers, customer]
  emit()
  return customer
}

export function updateCustomer(id: string, data: CustomerFormValues) {
  customers = customers.map((customer) =>
    customer.id === id ? { ...customer, ...data } : customer,
  )
  emit()
}

export function removeCustomer(id: string) {
  customers = customers.filter((customer) => customer.id !== id)
  emit()
}

export function useCustomers(): Customer[] {
  return React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}
