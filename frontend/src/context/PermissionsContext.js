import { createContext, use } from 'react'

const PermissionsContext = createContext({})

export const usePermissions = () => use(PermissionsContext)

export default PermissionsContext
