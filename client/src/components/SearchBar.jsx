import { InputGroup, InputLeftElement, InputRightElement, Input, IconButton, useColorModeValue } from '@chakra-ui/react'
import { FiSearch, FiX } from 'react-icons/fi'

const SearchBar = ({ value, onChange }) => {
  const bg = useColorModeValue('white', 'gray.800')
  const border = useColorModeValue('gray.200', 'gray.700')

  return (
    <InputGroup size="lg" flex={1}>
      <InputLeftElement pointerEvents="none" h="full">
        <FiSearch color="var(--chakra-colors-gray-400)" />
      </InputLeftElement>
      <Input
        placeholder="Search by name, company, role or country..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        bg={bg}
        borderColor={border}
        borderRadius="xl"
        boxShadow="card"
        autoComplete="off"
        name="user-search"
        _hover={{ borderColor: 'brand.300' }}
        _focus={{ borderColor: 'brand.500', boxShadow: '0 0 0 1px var(--chakra-colors-brand-500)' }}
      />
      {value && (
        <InputRightElement h="full">
          <IconButton aria-label="Clear search" icon={<FiX />} size="sm" variant="ghost"
            borderRadius="full" onClick={() => onChange('')} />
        </InputRightElement>
      )}
    </InputGroup>
  )
}

export default SearchBar