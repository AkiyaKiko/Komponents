import { useEffect, useState } from 'react'
type Reference = {
  names: string[]
  fields: { owner: string; key: string; type: string; control: string; help?: string }[]
}
type Catalog = Record<string, Reference>
let pending: Promise<Catalog> | undefined
export function useReference() {
  const [catalog, setCatalog] = useState<Catalog | null>()
  useEffect(() => {
    let active = true
    pending ??= fetch('./ai/props.json').then((response) => {
      if (!response.ok) throw Error('Unavailable API reference')
      return response.json()
    })
    pending.then(
      (data) => {
        if (active) setCatalog(data)
      },
      () => {
        pending = undefined
        if (active) setCatalog(null)
      },
    )
    return () => {
      active = false
    }
  }, [])
  return catalog
}
