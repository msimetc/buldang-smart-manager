import { useCallback, useEffect, useRef, useState } from 'react'
import type { RealtimeChannel } from '@supabase/supabase-js'
import { isSupabaseConfigured, sessionReady, supabase } from './supabaseClient'

type StorageState<T> = [T, (value: T | ((previous: T) => T)) => void]

export function useLocalOnly<T>(key: string, fallback: T): StorageState<T> {
  return useLocalCache(key, fallback)
}

function useLocalCache<T>(key: string, fallback: T): StorageState<T> {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = window.localStorage.getItem(key)
      return saved ? (JSON.parse(saved) as T) : fallback
    } catch {
      return fallback
    }
  })

  const update = (next: T | ((previous: T) => T)) => {
    setValue((previous) => {
      const resolved = typeof next === 'function' ? (next as (previous: T) => T)(previous) : next
      try {
        window.localStorage.setItem(key, JSON.stringify(resolved))
      } catch {
        /* storage full or unavailable, keep in-memory only */
      }
      return resolved
    })
  }

  return [value, update]
}

type SyncedOptions<T> = {
  table: string
  storageKey: string
  seed: T[]
  toRow: (item: T) => Record<string, unknown>
  fromRow: (row: Record<string, unknown>) => T
  orderBy?: { column: string; ascending?: boolean }
}

export function useSyncedCollection<T extends { id: number | string }>(options: SyncedOptions<T>) {
  const { table, storageKey, seed, toRow, fromRow, orderBy } = options
  const [items, setItems] = useLocalCache<T[]>(storageKey, seed)
  const bootstrapped = useRef(false)

  const refetch = useCallback(async () => {
    if (!supabase) return
    const query = orderBy
      ? supabase.from(table).select('*').order(orderBy.column, { ascending: orderBy.ascending ?? true })
      : supabase.from(table).select('*')
    const { data, error } = await query
    if (error) {
      console.error(`[sync] ${table} 조회 실패`, error.message)
      return
    }
    if (data) setItems(data.map((row) => fromRow(row as Record<string, unknown>)))
  }, [table, orderBy, fromRow, setItems])

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return
    let channel: RealtimeChannel | null = null
    let cancelled = false

    sessionReady.then(async () => {
      if (cancelled || !supabase) return

      if (!bootstrapped.current) {
        bootstrapped.current = true
        const query = orderBy
          ? supabase.from(table).select('*').order(orderBy.column, { ascending: orderBy.ascending ?? true })
          : supabase.from(table).select('*')
        const { data, error } = await query
        if (error) {
          console.error(`[sync] ${table} 초기 조회 실패`, error.message)
        } else if (cancelled) {
          return
        } else if (data && data.length > 0) {
          setItems(data.map((row) => fromRow(row as Record<string, unknown>)))
        } else if (seed.length > 0) {
          const { error: seedError } = await supabase.from(table).upsert(seed.map(toRow))
          if (seedError) console.error(`[sync] ${table} 초기 시드 업로드 실패`, seedError.message)
        }
      }

      if (cancelled || !supabase) return
      channel = supabase
        .channel(`public:${table}`)
        .on('postgres_changes', { event: '*', schema: 'public', table }, () => {
          refetch()
        })
        .subscribe()
    })

    return () => {
      cancelled = true
      if (channel && supabase) supabase.removeChannel(channel)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table])

  const upsertItem = useCallback(
    (item: T) => {
      setItems((previous) => {
        const exists = previous.some((existing) => existing.id === item.id)
        return exists ? previous.map((existing) => (existing.id === item.id ? item : existing)) : [...previous, item]
      })
      if (isSupabaseConfigured && supabase) {
        sessionReady.then(() => {
          supabase!.from(table).upsert(toRow(item)).then(({ error }) => {
            if (error) console.error(`[sync] ${table} upsert 실패`, error.message)
          })
        })
      }
    },
    [table, toRow, setItems],
  )

  const removeItem = useCallback(
    (id: T['id']) => {
      setItems((previous) => previous.filter((existing) => existing.id !== id))
      if (isSupabaseConfigured && supabase) {
        sessionReady.then(() => {
          supabase!.from(table).delete().eq('id', id).then(({ error }) => {
            if (error) console.error(`[sync] ${table} delete 실패`, error.message)
          })
        })
      }
    },
    [table, setItems],
  )

  return { items, setItems, upsertItem, removeItem, refetch }
}
