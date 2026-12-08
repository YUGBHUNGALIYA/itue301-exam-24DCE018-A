import { useMemo, useState } from 'react'
import AuthContext from './AuthContext.js'

export function AuthProvider({ children }) {
  const [session, setSession] = useState({
    customer: null,
    token: null,
    role: null,
  })

  const value = useMemo(
    () => ({
      ...session,
      login: ({ customer, token, role }) =>
        setSession({ customer, token, role }),
      logout: () => setSession({ customer: null, token: null, role: null }),
    }),
    [session],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
