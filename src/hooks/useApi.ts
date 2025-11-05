// Production-ready React hooks for Supabase API
import { useState, useEffect, useCallback } from 'react'
import { api, Product } from '@/lib/supabase'
import { AppError } from '@/lib/error-handler'

// Generic hook for any async function with better error handling
function useAsync<T>(asyncFn: () => Promise<T>, deps: any[] = []) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const memoizedAsyncFn = useCallback(asyncFn, [asyncFn, ...deps])

  useEffect(() => {
    let cancelled = false

    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        const result = await memoizedAsyncFn()
        if (!cancelled) {
          setData(result)
        }
      } catch (err) {
        if (!cancelled) {
          if (err instanceof AppError) {
            setError(err.message)
          } else {
            setError(err instanceof Error ? err.message : 'Something went wrong')
          }
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchData()

    return () => {
      cancelled = true
    }
  }, [memoizedAsyncFn])

  return { data, loading, error }
}

// Product hooks
export function useProducts(page: number = 1, limit: number = 20) {
  return useAsync(() => api.getProducts(page, limit), [page, limit])
}

export function useFeaturedProducts() {
  return useAsync(() => api.getFeaturedProducts(), [])
}

export function useProduct(id: string) {
  return useAsync(() => api.getProduct(id), [id])
}

// NFT Drop hooks
export function useNFTDrops(page: number = 1, limit: number = 20) {
  return useAsync(() => api.getNFTDrops(page, limit), [page, limit])
}

export function useNFTDrop(id: string) {
  return useAsync(() => api.getNFTDrop(id), [id])
}

// Search hook with better error handling
export function useSearch() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [results, setResults] = useState<{
    data: Product[]
    total: number
    page: number
    limit: number
    totalPages: number
    searchTerm: string
  } | null>(null)

  const search = useCallback(async (term: string, page: number = 1, limit: number = 20) => {
    try {
      setLoading(true)
      setError(null)
      const searchResults = await api.searchProducts(term, page, limit)
      setResults(searchResults)
      return searchResults
    } catch (err) {
      let errorMessage = 'Search failed'
      if (err instanceof AppError) {
        errorMessage = err.message
      } else if (err instanceof Error) {
        errorMessage = err.message
      }
      setError(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const clearResults = useCallback(() => {
    setResults(null)
    setError(null)
  }, [])

  return { 
    search, 
    loading, 
    error, 
    results,
    clearResults
  }
}

// Pagination hook
export function usePagination(initialPage: number = 1, initialLimit: number = 20) {
  const [page, setPage] = useState(initialPage)
  const [limit, setLimit] = useState(initialLimit)

  const goToPage = useCallback((newPage: number) => {
    setPage(Math.max(1, newPage))
  }, [])

  const nextPage = useCallback(() => {
    setPage(prev => prev + 1)
  }, [])

  const prevPage = useCallback(() => {
    setPage(prev => Math.max(1, prev - 1))
  }, [])

  const changeLimit = useCallback((newLimit: number) => {
    setLimit(Math.max(1, Math.min(100, newLimit)))
    setPage(1) // Reset to first page when changing limit
  }, [])

  return {
    page,
    limit,
    goToPage,
    nextPage,
    prevPage,
    changeLimit,
    setPage,
    setLimit
  }
}
