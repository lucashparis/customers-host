'use client'

import { createInstance } from '@module-federation/enhanced/runtime'

const REMOTE_ENTRY =
  process.env.NEXT_PUBLIC_ADDRESS_REMOTE_ENTRY ??
  'http://localhost:5001/mf-manifest.json'

type MFInstance = ReturnType<typeof createInstance>

let instance: MFInstance | null = null

export function getFederation(): MFInstance {
  if (instance) return instance

  instance = createInstance({
    name: 'customers_host',
    remotes: [
      {
        name: 'address',
        alias: 'address',
        entry: REMOTE_ENTRY,
      },
    ],
  })

  return instance
}
