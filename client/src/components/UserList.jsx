import { useEffect, useRef } from 'react'
import { Center, SimpleGrid, Skeleton, SkeletonCircle, Spinner, Text, VStack, Box, useColorModeValue } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { FiUserX, FiAlertCircle } from 'react-icons/fi'
import UserCard from './UserCard'

const MotionBox = motion.create(Box) 

const SkeletonCard = () => {
  const bg = useColorModeValue('white', 'gray.800')
  const border = useColorModeValue('gray.200', 'gray.700')
  return (
    <Box bg={bg} borderWidth="1px" borderColor={border} borderRadius="2xl" p={5} boxShadow="card">
      <Skeleton height="40px" borderRadius="lg" mb={4} />
      <SkeletonCircle size="12" mb={3} />
      <Skeleton height="12px" mb={2} />
      <Skeleton height="12px" width="70%" />
    </Box>
  )
}

const UserList = ({ users, isLoading, isLoadingMore, hasMore, onLoadMore, error, onDelete }) => {
  const subtleText = useColorModeValue('gray.500', 'gray.400')
  const sentinelRef = useRef(null)

  useEffect(() => {
    if (!hasMore || isLoading) return undefined

    const node = sentinelRef.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          onLoadMore?.()
        }
      },
      { rootMargin: '200px' }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [hasMore, isLoading, onLoadMore])

  if (isLoading) {
    return (
      <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} spacing={5}>
        {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
      </SimpleGrid>
    )
  }

  if (error) {
    return (
      <Center py={20}>
        <VStack spacing={3}>
          <FiAlertCircle size={40} color="var(--chakra-colors-red-400)" />
          <Text color="red.500" fontWeight={600}>Error loading users</Text>
          <Text color={subtleText} fontSize="sm">{error}</Text>
        </VStack>
      </Center>
    )
  }

  if (users.length === 0) {
    return (
      <Center py={20}>
        <VStack spacing={3}>
          <FiUserX size={40} color="var(--chakra-colors-gray-400)" />
          <Text fontWeight={600}>No users found</Text>
          <Text color={subtleText} fontSize="sm">Try adjusting your search or add a new user.</Text>
        </VStack>
      </Center>
    )
  }

  return (
    <>
      <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} spacing={5}>
        {users.map((user, index) => (
          <MotionBox
            key={user.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: Math.min((index % 30) * 0.03, 0.3) }}
          >
            <UserCard user={user} onDelete={onDelete} />
          </MotionBox>
        ))}
      </SimpleGrid>

      {/* Invisible trigger — loading the next page happens when this scrolls into view */}
      <Box ref={sentinelRef} h="1px" />

      {isLoadingMore && (
        <Center py={6}>
          <Spinner size="md" color="brand.500" thickness="3px" />
        </Center>
      )}

      {!hasMore && users.length > 0 && (
        <Center py={6}>
          <Text fontSize="sm" color={subtleText}>You've reached the end of the list.</Text>
        </Center>
      )}
    </>
  )
}

export default UserList