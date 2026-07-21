import { z } from 'zod'
import { onlyDigits } from '@/lib/masks'
import { UFS } from '@/lib/ufs'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ufValues = UFS.map((uf) => uf.value)

/**
 * Schema do cadastro. Recebe os e-mails ja usados por OUTROS clientes para
 * validar unicidade dentro do proprio schema (RF-7) — o erro sai no FormMessage,
 * sem setError manual. A mascara/consulta de CEP e do address-remote; aqui o
 * host so exige 8 digitos.
 */
export function makeCustomerSchema(existingEmails: string[]) {
  const taken = new Set(existingEmails.map((email) => email.trim().toLowerCase()))
  return z.object({
    nome: z.string().trim().min(2, 'Informe ao menos 2 caracteres.'),
    email: z
      .string()
      .trim()
      .min(1, 'Obrigatório.')
      .refine((value) => EMAIL_RE.test(value), 'E-mail inválido.')
      .refine((value) => !taken.has(value.toLowerCase()), 'E-mail já cadastrado.'),
    telefone: z.string().refine((value) => {
      const len = onlyDigits(value).length
      return len >= 10 && len <= 11
    }, 'Telefone inválido.'),
    cep: z.string().refine((value) => onlyDigits(value).length === 8, 'CEP incompleto.'),
    logradouro: z.string(),
    numero: z.string().trim().min(1, 'Obrigatório.'),
    complemento: z.string(),
    bairro: z.string().trim().min(1, 'Obrigatório.'),
    cidade: z.string().trim().min(1, 'Obrigatório.'),
    estado: z.string().refine((value) => ufValues.includes(value), 'Selecione um estado.'),
  })
}

export type CustomerFormValues = z.infer<ReturnType<typeof makeCustomerSchema>>
