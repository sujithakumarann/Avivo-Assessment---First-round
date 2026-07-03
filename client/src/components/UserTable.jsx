import { useEffect, useRef } from 'react'
import {
  AlertDialog, AlertDialogBody, AlertDialogContent, AlertDialogFooter,
  AlertDialogHeader, AlertDialogOverlay, Avatar, Badge, Box, Button, Center,
  Divider, HStack, IconButton, Spinner, Table, TableContainer, Tbody, Td, Text,
  Th, Thead, Tooltip, Tr, useBreakpointValue, useColorModeValue, useDisclosure, VStack,
} from '@chakra-ui/react'
import { FiAlertCircle, FiMapPin, FiTrash2, FiUserX } from 'react-icons/fi'

const DeleteConfirm = ({ isOpen, onClose, onConfirm, userName }) => {
  const cancelRef = useRef(null)
  return (
    <AlertDialog isOpen={isOpen} leastDestructiveRef={cancelRef} onClose={onClose} isCentered>
      <AlertDialogOverlay backdropFilter="blur(2px)">
        <AlertDialogContent borderRadius="xl" mx={4}>
          <AlertDialogHeader fontSize="lg" fontWeight="bold">Delete User</AlertDialogHeader>
          <AlertDialogBody>
            Are you sure you want to delete <strong>{userName}</strong>? This only removes
            the user from the current list and cannot be undone.
          </AlertDialogBody>
          <AlertDialogFooter>
            <Button ref={cancelRef} onClick={onClose} variant="ghost">Cancel</Button>
            <Button colorScheme="red" onClick={onConfirm} ml={3}>Delete</Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialogOverlay>
    </AlertDialog>
  )
}

const UserRow = ({ user, onDelete }) => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const rowHover = useColorModeValue('gray.50', 'gray.700')
  const subtleText = useColorModeValue('gray.500', 'gray.400')

  return (
    <>
      <Tr _hover={{ bg: rowHover }} transition="background 0.15s ease">
        <Td>
          <HStack spacing={3}>
            <Avatar name={user.name} src={user.image} size="sm" />
            <VStack align="flex-start" spacing={0}>
              <Text fontWeight="600" fontSize="sm">{user.name || 'Unnamed User'}</Text>
              <Text fontSize="xs" color={subtleText}>{user.email}</Text>
            </VStack>
          </HStack>
        </Td>
        <Td>
          <Badge colorScheme="blue" borderRadius="full" px={2.5} py={0.5} fontWeight={600}>
            {user.companyName}
          </Badge>
        </Td>
        <Td>
          <Badge colorScheme="purple" borderRadius="full" px={2.5} py={0.5} fontWeight={600}>
            {user.role}
          </Badge>
        </Td>
        <Td><Text fontSize="sm" color={subtleText}>{user.country}</Text></Td>
        <Td isNumeric>
          <Tooltip label="Delete user" hasArrow placement="top">
            <IconButton
              size="sm" colorScheme="red" variant="ghost" icon={<FiTrash2 />}
              onClick={onOpen} aria-label={`Delete ${user.name}`} borderRadius="lg"
              sx={{ _active: { transform: 'none' }, _focus: { boxShadow: 'none' }, _focusVisible: { boxShadow: 'outline' } }}
            />
          </Tooltip>
        </Td>
      </Tr>

      <DeleteConfirm
        isOpen={isOpen} onClose={onClose} userName={user.name}
        onConfirm={() => { onDelete(user.id); onClose() }}
      />
    </>
  )
}

const UserRowMobile = ({ user, onDelete }) => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const border = useColorModeValue('gray.200', 'gray.700')
  const subtleText = useColorModeValue('gray.500', 'gray.400')

  return (
    <>
      <Box px={4} py={3} borderBottom="1px solid" borderColor={border}>
        <HStack justify="space-between" align="flex-start">
          <HStack spacing={3} minW={0} flex={1}>
            <Avatar name={user.name} src={user.image} size="sm" flexShrink={0} />
            <VStack align="flex-start" spacing={0} minW={0}>
              <Text fontWeight="600" fontSize="sm" noOfLines={1}>{user.name || 'Unnamed User'}</Text>
              <Text fontSize="xs" color={subtleText} noOfLines={1}>{user.email}</Text>
            </VStack>
          </HStack>
          <IconButton
            size="sm" colorScheme="red" variant="ghost" icon={<FiTrash2 />}
            onClick={onOpen} aria-label={`Delete ${user.name}`} borderRadius="lg" flexShrink={0}
          />
        </HStack>

        <HStack spacing={2} mt={3} wrap="wrap">
          <Badge colorScheme="blue" borderRadius="full" px={2.5} py={0.5} fontWeight={600}>
            {user.companyName}
          </Badge>
          <Badge colorScheme="purple" borderRadius="full" px={2.5} py={0.5} fontWeight={600}>
            {user.role}
          </Badge>
        </HStack>

        <HStack mt={2} spacing={1} color={subtleText} fontSize="xs">
          <FiMapPin size={12} />
          <Text>{user.country}</Text>
        </HStack>
      </Box>

      <DeleteConfirm
        isOpen={isOpen} onClose={onClose} userName={user.name}
        onConfirm={() => { onDelete(user.id); onClose() }}
      />
    </>
  )
}

const UserTable = ({ users, isLoading, isLoadingMore, hasMore, onLoadMore, error, onDelete }) => {
  const cardBg = useColorModeValue('white', 'gray.800')
  const border = useColorModeValue('gray.200', 'gray.700')
  const headerBg = useColorModeValue('gray.50', 'gray.900')
  const subtleText = useColorModeValue('gray.500', 'gray.400')
  const sentinelRef = useRef(null)
  const isMobile = useBreakpointValue({ base: true, md: false })

  useEffect(() => {
    if (!hasMore || isLoading) return undefined
    const node = sentinelRef.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) onLoadMore?.() },
      { rootMargin: '200px' }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [hasMore, isLoading, onLoadMore])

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

  if (!isLoading && users.length === 0) {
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

  const footer = (
    <>
      {isLoadingMore && (
        <Center py={4}><Spinner size="md" color="brand.500" thickness="3px" /></Center>
      )}
      {!isLoading && !hasMore && users.length > 0 && (
        <Center py={4}>
          <Text fontSize="sm" color={subtleText}>You've reached the end of the list.</Text>
        </Center>
      )}
      <Box ref={sentinelRef} h="1px" />
    </>
  )

  /* ---------- mobile: stacked list ---------- */
  if (isMobile) {
    return (
      <Box bg={cardBg} borderWidth="1px" borderColor={border} borderRadius="2xl" overflow="hidden" boxShadow="card">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <Box key={i} h="72px" bg={headerBg} opacity={0.6} borderBottom="1px solid" borderColor={border} />
            ))
          : users.map((user) => <UserRowMobile key={user.id} user={user} onDelete={onDelete} />)}
        {footer}
      </Box>
    )
  }

  /* ---------- desktop: table ---------- */
  return (
    <Box bg={cardBg} borderWidth="1px" borderColor={border} borderRadius="2xl" overflow="hidden" boxShadow="card">
      <TableContainer overflowX="auto">
        <Table variant="simple" size="md">
          <Thead bg={headerBg}>
            <Tr>
              <Th>User</Th>
              <Th>Company</Th>
              <Th>Role</Th>
              <Th>Country</Th>
              <Th isNumeric>Actions</Th>
            </Tr>
          </Thead>
          <Tbody>
            {isLoading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <Tr key={i}>
                    <Td colSpan={5}>
                      <Box h="40px" bg={headerBg} borderRadius="md" opacity={0.6} />
                    </Td>
                  </Tr>
                ))
              : users.map((user) => <UserRow key={user.id} user={user} onDelete={onDelete} />)}
          </Tbody>
        </Table>
      </TableContainer>
      {!isLoading && <Divider borderColor={border} />}
      {footer}
    </Box>
  )
}

export default UserTable