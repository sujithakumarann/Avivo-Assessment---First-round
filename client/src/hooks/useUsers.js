import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchUsers } from '../api/userApi'
import { mapUser, createUserFromForm } from '../utils/mapUser'

const PAGE_SIZE = 30

export const useUsers = () => {
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [error, setError] = useState(null)
  const skipRef = useRef(0)

  const loadPage = useCallback(async (skip, { replace = false } = {}) => {
    if (replace) setIsLoading(true)
    else setIsLoadingMore(true)
    setError(null)

    try {
      const { users: rawUsers, total } = await fetchUsers(skip, PAGE_SIZE)
      const mapped = rawUsers.map(mapUser)

      setUsers((prev) => (replace ? mapped : [...prev, ...mapped]))
      skipRef.current = skip + PAGE_SIZE
      setHasMore(skip + PAGE_SIZE < total)
    } catch (err) {
      setError(err.message ?? 'Failed to fetch users')
    } finally {
      setIsLoading(false)
      setIsLoadingMore(false)
    }
  }, [])

  useEffect(() => {
    loadPage(0, { replace: true })
  }, [loadPage])

  const loadMore = useCallback(() => {
    if (isLoading || isLoadingMore || !hasMore) return
    loadPage(skipRef.current)
  }, [loadPage, isLoading, isLoadingMore, hasMore])

  const refresh = useCallback(() => {
    skipRef.current = 0
    setHasMore(true)
    loadPage(0, { replace: true })
  }, [loadPage])

  const addUser = useCallback((formData) => {
    setUsers((prev) => [createUserFromForm(formData), ...prev])
  }, [])

  const deleteUser = useCallback((id) => {
    setUsers((prev) => prev.filter((user) => user.id !== id))
  }, [])

  return {
    users,
    isLoading,
    isLoadingMore,
    hasMore,
    error,
    refresh,
    addUser,
    deleteUser,
    loadMore,
  }
}