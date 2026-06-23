/* eslint-disable react-hooks/exhaustive-deps */
import React, { forwardRef } from 'react'
import ReactDOM from 'react-dom'
import '../styles/Modal.css'
import { useRef } from 'react'
import { useEffect } from 'react'
import ModalTitles from './ModalTitles'
import ModalButtons from './ModalButtons'
import { useTranslation } from 'react-i18next'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  CustomColor: string
  
  
}

const Modal = forwardRef<HTMLDivElement, ModalProps>(
  ({ isOpen, onClose, children, CustomColor = 'bg-white' }) => {
    const { t, i18n } = useTranslation()
    const modalOverlayRef = useRef(null)

    const handleClickOutside = (event: globalThis.MouseEvent) => {
      // if (modalOverlayRef.current === event.target) {
      //   onClose();
      // }

      if (modalOverlayRef.current === event.target) {
        onClose()
      }
    }

    useEffect(() => {
      if (isOpen) {
        document.addEventListener('click', handleClickOutside)
      }

      return () => {
        document.removeEventListener('click', handleClickOutside)
      }
    }, [isOpen])

    if (!isOpen) {
      return null
    }

    return ReactDOM.createPortal(
      <div
        dir={i18n.language === 'en' ? 'ltr' : 'rtl'}
        className={`modal-overlay `}
        ref={modalOverlayRef}
      >
        <div className={`modal-content ${CustomColor}`}>
          <ModalTitles
            title={t('Add New Site')}
            desc={t(
              'Access your existing Site, Single stand- alone camera or encoder',
            )}
          />
          <button
            className={`modal-close  ${
              i18n.language === 'fa' ? ' modal-close-right' : null
            } `}
            onClick={onClose}
          >
            <svg
              aria-hidden="true"
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 
                 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1
                  1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
            <span className="sr-only">بستن </span>
          </button>

          {children}

          <div className="flex justify-end items-center bg-gray-100 w-full h-[70px]">
            <ModalButtons title={t('Cancel')} />
            <ModalButtons title={t('Add')} />
          </div>
        </div>
      </div>,
      document.getElementById('modal-root') as Element,
    )
  },
)

export default Modal
