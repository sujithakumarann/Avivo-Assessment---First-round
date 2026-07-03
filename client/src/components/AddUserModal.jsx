import { useState } from 'react'
import {
  Box,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  SimpleGrid,
  Text,
  useColorModeValue,
} from '@chakra-ui/react'

const EMPTY_FORM = {
  name: '',
  companyName: '',
  role: '',
  country: '',
  email: '',
}

const AddUserModal = ({ isOpen, onClose, onAddUser, finalFocusRef }) => {
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})

  const overlayBg = useColorModeValue('blackAlpha.300', 'blackAlpha.600')
  const modalBg = useColorModeValue('white', 'gray.800')

  const handleChange = (field) => (e) => {
    setForm((prev) => ({
      ...prev,
      [field]: e.target.value,
    }))

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }))
    }
  }

  const validate = () => {
    const nextErrors = {}

    if (!form.name.trim()) nextErrors.name = 'Name is required'
    if (!form.companyName.trim())
      nextErrors.companyName = 'Company name is required'
    if (!form.role.trim()) nextErrors.role = 'Role is required'
    if (!form.country.trim()) nextErrors.country = 'Country is required'

    if (
      form.email &&
      !/^\S+@\S+\.\S+$/.test(form.email)
    ) {
      nextErrors.email = 'Enter a valid email address'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleClose = () => {
    setForm(EMPTY_FORM)
    setErrors({})
    onClose()
  }

  const handleSubmit = () => {
    if (!validate()) return

    onAddUser(form)
    handleClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      isCentered
      size="lg"
      finalFocusRef={finalFocusRef}
    >
      <ModalOverlay bg={overlayBg} backdropFilter="blur(2px)" />

      <ModalContent bg={modalBg} borderRadius="2xl" mx={4}>
        <ModalHeader pb={1}>
          <Text fontSize="xl" fontWeight="700">
            Add New User
          </Text>

          <Text
            fontSize="sm"
            color="gray.500"
            fontWeight="normal"
            mt={1}
          >
            Create a new local user record.
          </Text>
        </ModalHeader>

        <ModalCloseButton top={5} />

        <ModalBody py={4}>
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
            {/* Full Name */}
            <FormControl isRequired isInvalid={!!errors.name}>
              <FormLabel fontSize="sm">Full Name</FormLabel>

              <Input
                placeholder="Enter user's full name"
                value={form.name}
                onChange={handleChange('name')}
                borderRadius="lg"
                autoComplete="off"
                name="new-user-name"
              />

              <FormErrorMessage>
                {errors.name}
              </FormErrorMessage>
            </FormControl>

            {/* Company */}
            <FormControl isRequired isInvalid={!!errors.companyName}>
              <FormLabel fontSize="sm">Company Name</FormLabel>

              <Input
                placeholder="Enter company name"
                value={form.companyName}
                onChange={handleChange('companyName')}
                borderRadius="lg"
                autoComplete="off"
                name="new-user-company"
              />

              <FormErrorMessage>
                {errors.companyName}
              </FormErrorMessage>
            </FormControl>

            {/* Role */}
            <FormControl isRequired isInvalid={!!errors.role}>
              <FormLabel fontSize="sm">Role</FormLabel>

              <Input
                placeholder="Enter job title"
                value={form.role}
                onChange={handleChange('role')}
                borderRadius="lg"
                autoComplete="off"
                name="new-user-role"
              />

              <FormErrorMessage>
                {errors.role}
              </FormErrorMessage>
            </FormControl>

            {/* Country */}
            <FormControl isRequired isInvalid={!!errors.country}>
              <FormLabel fontSize="sm">Country</FormLabel>

              <Input
                placeholder="Select or enter country"
                value={form.country}
                onChange={handleChange('country')}
                borderRadius="lg"
                autoComplete="off"
                name="new-user-country"
              />

              <FormErrorMessage>
                {errors.country}
              </FormErrorMessage>
            </FormControl>

            {/* Email */}
            <FormControl
              isInvalid={!!errors.email}
              gridColumn={{ md: 'span 2' }}
            >
              <FormLabel fontSize="sm">
                Email{' '}
                <Box
                  as="span"
                  color="gray.400"
                  fontWeight="normal"
                >
                  (optional)
                </Box>
              </FormLabel>

              <Input
                placeholder="Enter email address (optional)"
                value={form.email}
                onChange={handleChange('email')}
                borderRadius="lg"
                autoComplete="off"
                name="new-user-email"
              />

              <FormErrorMessage>
                {errors.email}
              </FormErrorMessage>
            </FormControl>
          </SimpleGrid>
        </ModalBody>

        <ModalFooter gap={3}>
          <Button variant="ghost" onClick={handleClose}>
            Cancel
          </Button>

          <Button colorScheme="brand" onClick={handleSubmit} px={6}>
            Add User
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

export default AddUserModal