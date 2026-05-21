import './Modal.css'

interface ModalProps {
  open: boolean
  title: string
  children: React.ReactNode
  onClose?: () => void
}

export function Modal({ open, title, children, onClose }: ModalProps) {
  if (!open) return null

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal">
        <h2 id="modal-title" className="modal__title">
          {title}
        </h2>
        <div className="modal__body">{children}</div>
        {onClose && (
          <button type="button" className="modal__button" onClick={onClose}>
            Close
          </button>
        )}
      </div>
    </div>
  )
}
