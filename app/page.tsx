import { CustomersView } from '@/components/customers-view'

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-6 p-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Clientes</h1>
        <p className="text-sm text-muted-foreground">
          Liste, cadastre, edite e exclua clientes. Os dados ficam em memória durante a sessão.
        </p>
      </header>
      <CustomersView />
    </main>
  )
}
