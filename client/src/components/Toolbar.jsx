import {
  Button, Flex, IconButton, Menu, MenuButton, MenuItemOption, MenuList,
  MenuOptionGroup, Tooltip, useBreakpointValue, useColorModeValue,
} from '@chakra-ui/react'
import { FiChevronDown, FiFilter, FiGrid, FiList, FiPlus, FiRefreshCw } from 'react-icons/fi'
import SearchBar from './SearchBar'

const SORT_OPTIONS = [
  { value: 'name', label: 'Name' },
  { value: 'companyName', label: 'Company' },
  { value: 'role', label: 'Role' },
  { value: 'country', label: 'Country' },
]

const Toolbar = ({
  searchTerm, onSearchChange, onRefresh, onAddClick, addUserBtnRef, isLoading,
  sortBy, onSortChange, viewMode, onViewModeChange,
}) => {
  const menuBg = useColorModeValue('white', 'gray.800')
  const border = useColorModeValue('gray.200', 'gray.700')
  const activeBg = useColorModeValue('brand.50', 'brand.900')
  const activeColor = useColorModeValue('brand.600', 'brand.200')
  const isCompact = useBreakpointValue({ base: true, md: false })
  const btnSize = useBreakpointValue({ base: 'md', md: 'lg' })

  return (
    <Flex direction={{ base: 'column', md: 'row' }} justify="space-between"
      align={{ base: 'stretch', md: 'center' }} gap={3} mb={6}>
      <SearchBar value={searchTerm} onChange={onSearchChange} />

      <Flex gap={2} flexShrink={0} wrap="wrap">
        <Flex borderWidth="1px" borderColor={border} borderRadius="lg" overflow="hidden">
          <Tooltip label="Grid view" hasArrow>
            <IconButton
              aria-label="Grid view" icon={<FiGrid />} size={btnSize} borderRadius="none" variant="ghost"
              bg={viewMode === 'grid' ? activeBg : 'transparent'}
              color={viewMode === 'grid' ? activeColor : undefined}
              onClick={() => onViewModeChange('grid')}
            />
          </Tooltip>
          <Tooltip label="Table view" hasArrow>
            <IconButton
              aria-label="Table view" icon={<FiList />} size={btnSize} borderRadius="none" variant="ghost"
              bg={viewMode === 'table' ? activeBg : 'transparent'}
              color={viewMode === 'table' ? activeColor : undefined}
              onClick={() => onViewModeChange('table')}
            />
          </Tooltip>
        </Flex>

        <Menu closeOnSelect>
          <Tooltip label="Sort users" hasArrow>
            {isCompact ? (
              <MenuButton
                as={IconButton}
                aria-label="Sort users"
                icon={<FiFilter />}
                variant="outline"
                borderColor={border}
                size={btnSize}
              />
            ) : (
              <MenuButton as={Button} leftIcon={<FiFilter />} rightIcon={<FiChevronDown />}
                variant="outline" borderColor={border} size={btnSize}>
                Sort
              </MenuButton>
            )}
          </Tooltip>
          <MenuList bg={menuBg} borderColor={border} boxShadow="cardHover">
            <MenuOptionGroup title="Sort by" type="radio" value={sortBy} onChange={onSortChange}>
              {SORT_OPTIONS.map((opt) => (
                <MenuItemOption key={opt.value} value={opt.value}>{opt.label}</MenuItemOption>
              ))}
            </MenuOptionGroup>
          </MenuList>
        </Menu>

        <Tooltip label="Refresh user list" hasArrow>
          {isCompact ? (
            <IconButton
              aria-label="Refresh user list" icon={<FiRefreshCw />} onClick={onRefresh}
              isLoading={isLoading} variant="outline" borderColor={border} size={btnSize}
            />
          ) : (
            <Button leftIcon={<FiRefreshCw />} onClick={onRefresh} isLoading={isLoading}
              loadingText="Refreshing" variant="outline" borderColor={border} size={btnSize}>
              Refresh
            </Button>
          )}
        </Tooltip>

        <Tooltip label="Add a new user" hasArrow>
          <Button
            ref={addUserBtnRef}
            leftIcon={<FiPlus />} colorScheme="brand" onClick={onAddClick} size={btnSize}
            flex={{ base: 1, md: 'initial' }}
          >
            {isCompact ? 'Add' : 'Add User'}
          </Button>
        </Tooltip>
      </Flex>
    </Flex>
  )
}

export default Toolbar