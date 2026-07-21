'use client'

import * as React from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { CustomerForm, emptyCustomer } from '@/components/customer-form'
import {
  addCustomer,
  removeCustomer,
  updateCustomer,
  useCustomers,
  type Customer,
} from '@/lib/customers-store'
import type { CustomerFormValues } from '@/lib/customer-schema'

function toFormValues(customer: Customer): CustomerFormValues {
  return {
    nome: customer.nome,
    email: customer.email,
    telefone: customer.telefone,
    cep: customer.cep,
    logradouro: customer.logradouro,
    numero: customer.numero,
    complemento: customer.complemento,
    bairro: customer.bairro,
    cidade: customer.cidade,
    estado: customer.estado,
  }
}

export function CustomersView() {
  const customers = useCustomers()
  const [editing, setEditing] = React.useState<Customer | null>(null)
  const [formOpen, setFormOpen] = React.useState(false)
  const [deleting, setDeleting] = React.useState<Customer | null>(null)

  const existingEmails = React.useMemo(
    () => customers.filter((c) => c.id !== editing?.id).map((c) => c.email),
    [customers, editing],
  )

  function openCreate() {
    setEditing(null)
    setFormOpen(true)
  }

  function openEdit(customer: Customer) {
    setEditing(customer)
    setFormOpen(true)
  }

  function handleFormOpenChange(open: boolean) {
    setFormOpen(open)
    if (!open) setEditing(null)
  }

  function handleSubmit(values: CustomerFormValues) {
    if (editing) {
      updateCustomer(editing.id, values)
      toast.success('Cliente atualizado.')
    } else {
      addCustomer(values)
      toast.success('Cliente cadastrado.')
    }
    handleFormOpenChange(false)
  }

  function confirmDelete() {
    if (!deleting) return
    removeCustomer(deleting.id)
    toast.success('Cliente excluído.')
    setDeleting(null)
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {customers.length} {customers.length === 1 ? 'cliente' : 'clientes'}
        </p>
        <Button onClick={openCreate}>Novo cliente</Button>
      </div>

      {customers.length === 0 ? (
        <div className="grid place-items-center gap-3 rounded-lg border border-dashed p-10 text-center">
          <p className="text-sm text-muted-foreground">Nenhum cliente cadastrado ainda.</p>
          <Button variant="outline" onClick={openCreate}>
            Cadastrar o primeiro cliente
          </Button>
        </div>
      ) : (
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>E-mail</TableHead>
                <TableHead>Telefone</TableHead>
                <TableHead>Cidade/UF</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="font-medium">{customer.nome}</TableCell>
                  <TableCell className="text-muted-foreground">{customer.email}</TableCell>
                  <TableCell className="text-muted-foreground">{customer.telefone}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {customer.cidade}/{customer.estado}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="sm" onClick={() => openEdit(customer)}>
                        Editar
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => setDeleting(customer)}
                      >
                        Excluir
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={formOpen} onOpenChange={handleFormOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? 'Editar cliente' : 'Novo cliente'}</DialogTitle>
            <DialogDescription>
              Preencha os dados do cliente. Campos com * são obrigatórios.
            </DialogDescription>
          </DialogHeader>
          <CustomerForm
            key={editing?.id ?? 'novo'}
            defaultValues={editing ? toFormValues(editing) : emptyCustomer}
            existingEmails={existingEmails}
            onSubmit={handleSubmit}
            onCancel={() => handleFormOpenChange(false)}
            submitLabel={editing ? 'Salvar alterações' : 'Cadastrar'}
          />
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={deleting !== null}
        onOpenChange={(open) => {
          if (!open) setDeleting(null)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir cliente?</AlertDialogTitle>
            <AlertDialogDescription>
              {deleting
                ? `"${deleting.nome}" será removido da lista. Esta ação não pode ser desfeita.`
                : ''}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={confirmDelete}
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
