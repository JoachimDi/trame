import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// Sans `globals: true`, Vitest n'expose pas `afterEach` en global :
// Testing Library ne peut donc pas démonter les composants tout seul.
afterEach(() => {
  cleanup()
})
