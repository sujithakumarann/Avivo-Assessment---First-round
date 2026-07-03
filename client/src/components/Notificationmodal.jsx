import { useRef } from 'react'
import {
  AlertDialog, AlertDialogBody, AlertDialogContent, AlertDialogFooter,
  AlertDialogHeader, AlertDialogOverlay, Button,
} from '@chakra-ui/react'

const COLOR_SCHEME = {
  success: 'green',
  delete: 'red',
  error: 'red',
}

const NotificationModal = ({ isOpen, onClose, status = 'success', title, description }) => {
  const okRef = useRef(null)

  return (
    <AlertDialog isOpen={isOpen} leastDestructiveRef={okRef} onClose={onClose} isCentered>
      <AlertDialogOverlay backdropFilter="blur(2px)">
        <AlertDialogContent borderRadius="xl" mx={4}>
          <AlertDialogHeader fontSize="lg" fontWeight="bold">{title}</AlertDialogHeader>
          <AlertDialogBody>{description}</AlertDialogBody>
          <AlertDialogFooter>
            <Button ref={okRef} colorScheme={COLOR_SCHEME[status] ?? 'green'} onClick={onClose}>
              OK
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialogOverlay>
    </AlertDialog>
  )
}

export default NotificationModal