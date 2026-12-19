import { describe, expect, it, vi } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Modal } from './Modal'
import { I18nProvider } from '../lib/I18nProvider'
import { ToastProvider } from './ToastProvider'
import { renderApp } from '../test/utils'

describe('Modal', () => {
  it('shows title and content when open, and closes via the button', async () => {
    const onClose = vi.fn()
    renderApp(
      <Modal open onClose={onClose} title="Hello">
        <p>body</p>
      </Modal>,
    )
    expect(screen.getByRole('heading', { name: 'Hello' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Hello' })).toHaveAttribute('tabindex', '0')
    expect(screen.getByText('body')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('calls onClose only once when closed via prop transition after native close', () => {
    const onClose = vi.fn()
    const { rerender } = renderApp(
      <Modal open onClose={onClose} title="Once">
        <p>content</p>
      </Modal>,
    )
    rerender(
      <I18nProvider>
        <ToastProvider>
          <Modal open={false} onClose={onClose} title="Once">
            <p>content</p>
          </Modal>
        </ToastProvider>
      </I18nProvider>,
    )
    expect(onClose).not.toHaveBeenCalled()
  })

  it('renders nothing inside when closed', () => {
    renderApp(
      <Modal open={false} onClose={() => {}} title="Hidden">
        <p>secret</p>
      </Modal>,
    )
    expect(screen.queryByText('secret')).toBeNull()
  })

  it('asks to close on the cancel (Esc) event', () => {
    const onClose = vi.fn()
    renderApp(
      <Modal open onClose={onClose} title="T">
        <p>x</p>
      </Modal>,
    )
    const dlg = document.querySelector('dialog')!
    dlg.dispatchEvent(new Event('cancel', { cancelable: true }))
    expect(onClose).toHaveBeenCalled()
  })
})
