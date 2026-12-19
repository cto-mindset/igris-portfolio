import { Modal } from './Modal'
import { renderMarkdownLite } from '../lib/markdownLite'
import { ui } from '../config/copy'
import { useI18n } from '../lib/i18n'
import type { Note } from '../data/types'

export function NoteReaderModal({ note, onClose }: { note: Note | null; onClose: () => void }) {
  const { t } = useI18n()
  return (
    <Modal
      open={note !== null}
      onClose={onClose}
      title={note ? t(note.title) : ''}
      subtitle={note ? `${note.minutes} ${t(ui.notes.min)} · ${note.tags.join(' / ')}` : undefined}
    >
      {note && <article className="mx-auto max-w-[44rem] text-[0.9375rem]">{renderMarkdownLite(t(note.body))}</article>}
    </Modal>
  )
}
