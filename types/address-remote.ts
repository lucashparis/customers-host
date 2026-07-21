export interface Address {
  cep: string
  logradouro: string
  bairro: string
  cidade: string
  estado: string
}

export interface CepFieldProps {
  value: string
  onChange: (cep: string) => void
  onAddressFound?: (address: Address) => void
  onError?: (message: string) => void
  id?: string
  label?: string
  disabled?: boolean
}
