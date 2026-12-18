import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App.tsx'

// Test de fumée : vérifie que la chaîne Vitest + jsdom + Testing Library fonctionne.
// À remplacer par un test par rôle (getByRole) quand la coquille de l'écran existera.
describe('App', () => {
  it('se rend sans erreur', () => {
    const { container } = render(<App />)
    expect(container).not.toBeEmptyDOMElement()
  })
})
