import { CustomerForm } from '@/components/customer-form'

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-6 p-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Cadastro de Cliente</h1>
        <p className="text-sm text-muted-foreground">
          Dados cadastrais do cliente, como nome, e-mail, telefone e endereço.
        </p>
      </header>
      <CustomerForm />
    </main>
  )
}
