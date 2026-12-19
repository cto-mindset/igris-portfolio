import { render } from '@testing-library/react'
import type { ReactElement } from 'react'
import { I18nProvider } from '../lib/I18nProvider'
import { ToastProvider } from '../components/ToastProvider'

export function renderApp(ui: ReactElement) {
  return render(
    <I18nProvider>
      <ToastProvider>{ui}</ToastProvider>
    </I18nProvider>,
  )
}
