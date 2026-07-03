import { useMemo, useRef, useState } from 'react'
import {
  Box, Container, Flex, Heading, HStack, IconButton, Stat, StatLabel,
  StatNumber, Text, Tooltip, useColorMode, useColorModeValue, useDisclosure,
  VStack,
} from '@chakra-ui/react'
import { FiMoon, FiSun, FiUsers } from 'react-icons/fi'
import Toolbar from './components/Toolbar'
import UserList from './components/UserList'
import AddUserModal from './components/AddUserModal'
import NotificationModal from './components/NotificationModal'
import { useUsers } from './hooks/useUsers'
import UserTable from './components/UserTable'

function App() {
  const { users, isLoading, isLoadingMore, hasMore, error, refresh, addUser, deleteUser, loadMore } = useUsers()
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const { isOpen, onOpen, onClose } = useDisclosure()
  const { colorMode, toggleColorMode } = useColorMode()
  const addUserBtnRef = useRef(null)
  const [viewMode, setViewMode] = useState('grid')

  const {
    isOpen: isNotifyOpen,
    onOpen: onNotifyOpen,
    onClose: onNotifyClose,
  } = useDisclosure()
  const [notification, setNotification] = useState({
    status: 'success',
    title: '',
    description: '',
  })

  const showNotification = (status, title, description) => {
    setNotification({ status, title, description })
    onNotifyOpen()
  }

  const headerBg = useColorModeValue('white', 'gray.800')
  const border = useColorModeValue('gray.200', 'gray.700')
  const subtleText = useColorModeValue('gray.500', 'gray.400')

  const filteredUsers = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    const filtered = term
      ? users.filter((user) =>
          [user.name, user.companyName, user.role, user.country]
            .join(' ').toLowerCase().includes(term)
        )
      : users

    return [...filtered].sort((a, b) =>
      (a[sortBy] ?? '').localeCompare(b[sortBy] ?? '')
    )
  }, [users, searchTerm, sortBy])

  const handleAddUser = (formData) => {
    addUser(formData)
    showNotification(
      'success',
      'User created successfully',
      'The new user has been added to the user management system.'
    )
  }

  const handleDeleteUser = (id) => {
    deleteUser(id)
    showNotification('delete', 'User deleted', 'The user has been removed successfully.')
  }

  const handleRefresh = () => {
    refresh()
  }

  return (
    <Box minH="100vh">
      <Box bg={headerBg} borderBottom="1px solid" borderColor={border} position="sticky" top={0} zIndex={10} backdropFilter="saturate(180%) blur(6px)">
        <Container maxW="7xl" py={{ base: 4, md: 5 }} px={{ base: 4, md: 6 }}>
          <Flex justify="space-between" align="center" wrap="wrap" gap={4}>
            <HStack spacing={3}>
              <Flex align="center" justify="center" boxSize={{ base: '36px', md: '42px' }} borderRadius="xl"
                bgGradient="linear(to-br, brand.500, brand.700)" color="white" boxShadow="card" flexShrink={0}>
                <FiUsers size={18} />
              </Flex>
              <VStack align="flex-start" spacing={0}>
                <Heading size={{ base: 'sm', md: 'md' }} letterSpacing="-0.02em">User Management</Heading>
                <Text fontSize="xs" color={subtleText} display={{ base: 'none', sm: 'block' }}>Admin Console</Text>
              </VStack>
            </HStack>

            <HStack spacing={{ base: 3, md: 6 }}>
              <Stat textAlign="right">
                <StatLabel color={subtleText} fontSize="xs" whiteSpace="nowrap">Total Users</StatLabel>
                <StatNumber color="brand.600" fontSize={{ base: 'lg', md: '2xl' }}>{users.length}</StatNumber>
              </Stat>

              <Tooltip label={colorMode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'} hasArrow openDelay={300}>
                <IconButton
                  aria-label="Toggle color mode"
                  icon={colorMode === 'light' ? <FiMoon /> : <FiSun />}
                  onClick={toggleColorMode}
                  variant="outline"
                  borderColor={border}
                  borderRadius="lg"
                  size={{ base: 'sm', md: 'md' }}
                />
              </Tooltip>
            </HStack>
          </Flex>
        </Container>
      </Box>

      <Container maxW="7xl" py={{ base: 5, md: 8 }} px={{ base: 4, md: 6 }}>
        <Toolbar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onRefresh={handleRefresh}
          onAddClick={onOpen}
          addUserBtnRef={addUserBtnRef}
          isLoading={isLoading}
          sortBy={sortBy}
          onSortChange={setSortBy}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        {viewMode === 'grid' ? (
          <UserList
            users={filteredUsers}
            isLoading={isLoading}
            isLoadingMore={isLoadingMore}
            hasMore={hasMore}
            onLoadMore={loadMore}
            error={error}
            onDelete={handleDeleteUser}
          />
        ) : (
          <UserTable
            users={filteredUsers}
            isLoading={isLoading}
            isLoadingMore={isLoadingMore}
            hasMore={hasMore}
            onLoadMore={loadMore}
            error={error}
            onDelete={handleDeleteUser}
          />
        )}
      </Container>

      <AddUserModal
        isOpen={isOpen}
        onClose={onClose}
        onAddUser={handleAddUser}
        finalFocusRef={addUserBtnRef}
      />

      <NotificationModal
        isOpen={isNotifyOpen}
        onClose={onNotifyClose}
        status={notification.status}
        title={notification.title}
        description={notification.description}
        finalFocusRef={addUserBtnRef}
      />
    </Box>
  )
}

export default App