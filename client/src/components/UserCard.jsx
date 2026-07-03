import { useRef } from 'react'
import {
  AlertDialog, AlertDialogBody, AlertDialogContent, AlertDialogFooter,
  AlertDialogHeader, AlertDialogOverlay, Avatar, Badge, Box, Button, Flex,
  IconButton, Text, Tooltip, useColorModeValue, useDisclosure, VStack,
} from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { FiBriefcase, FiGlobe, FiMapPin, FiTrash2 } from 'react-icons/fi'

const MotionBox = motion.create(Box) 

const UserCard = ({ user, onDelete }) => {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const cancelRef = useRef(null)

  const cardBg = useColorModeValue('white', 'gray.800')
  const border = useColorModeValue('gray.200', 'gray.700')
  const hoverBorder = useColorModeValue('brand.300', 'brand.500')
  const subtleText = useColorModeValue('gray.500', 'gray.400')
  const iconColor = useColorModeValue('gray.400', 'gray.500')

  const handleConfirmDelete = () => {
    onDelete(user.id)
    onClose()
  }

  return (
    <>
      <MotionBox
        bg={cardBg}
        borderWidth="1px"
        borderColor={border}
        borderRadius="2xl"
        p={5}
        boxShadow="card"
        whileHover={{ y: -4, boxShadow: '0 12px 28px rgba(16,24,40,0.12)' }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        sx={{ '&:hover': { borderColor: hoverBorder } }}
      >
        <Flex justify="space-between" align="center" gap={3}>
          <Flex gap={3} align="center" minW={0}>
            <Avatar name={user.name} src={user.image} size="lg" />
            <VStack align="flex-start" spacing={0} minW={0}>
              <Text fontWeight="700" fontSize="md" noOfLines={1}>{user.name || 'Unnamed User'}</Text>
              <Text fontSize="sm" color={subtleText} noOfLines={1}>{user.email}</Text>
            </VStack>
          </Flex>

          <Tooltip label="Delete user" hasArrow placement="top">
            <IconButton
              size="sm" colorScheme="red" variant="ghost" icon={<FiTrash2 />}
              onClick={onOpen} aria-label={`Delete ${user.name}`} flexShrink={0} borderRadius="lg"
              sx={{ _active: { transform: 'none' }, _focus: { boxShadow: 'none' }, _focusVisible: { boxShadow: 'outline' } }}
            />
          </Tooltip>
        </Flex>

        <VStack align="flex-start" spacing={2} mt={5}>
          <Flex align="center" gap={2} color={subtleText} fontSize="sm">
            <FiBriefcase color={iconColor} /><Text noOfLines={1}>{user.role}</Text>
          </Flex>
          <Flex align="center" gap={2} color={subtleText} fontSize="sm">
            <FiMapPin color={iconColor} /><Text noOfLines={1}>{user.country}</Text>
          </Flex>

          <Flex gap={2} wrap="wrap" pt={2}>
            <Badge colorScheme="blue" borderRadius="full" px={3} py={0.5} fontWeight={600} display="flex" alignItems="center" gap={1}>
              <FiGlobe size={11} /> {user.companyName}
            </Badge>
            <Badge colorScheme="purple" borderRadius="full" px={3} py={0.5} fontWeight={600}>{user.role}</Badge>
          </Flex>
        </VStack>
      </MotionBox>

      <AlertDialog isOpen={isOpen} leastDestructiveRef={cancelRef} onClose={onClose} isCentered>
        <AlertDialogOverlay backdropFilter="blur(2px)">
          <AlertDialogContent borderRadius="xl">
            <AlertDialogHeader fontSize="lg" fontWeight="bold">Delete User</AlertDialogHeader>
            <AlertDialogBody>
              Are you sure you want to delete <strong>{user.name}</strong>? This only removes the user
              from the current list and cannot be undone.
            </AlertDialogBody>
            <AlertDialogFooter>
              <Button ref={cancelRef} onClick={onClose} variant="ghost">Cancel</Button>
              <Button colorScheme="red" onClick={handleConfirmDelete} ml={3}>Delete</Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </>
  )
}

export default UserCard