import { useTranslation } from 'react-i18next'
import styles from '../styles/modal.module.css'
import { FaInfoCircle } from 'react-icons/fa'
import i18next from 'i18next'

interface ModalTitlesProps {
  title: string
  desc: string
}

const ModalTitles: React.FC<ModalTitlesProps> = ({ title, desc }) => {
  const { t } = useTranslation()
  return (
    <>
      <div className={`${styles.topbar}  ${i18next.language==='fa' ? "pr-3 " :null }  `} >
        <div>
          <FaInfoCircle  className={`${i18next.language==='fa' ? "ml-2" :null } `} />
        </div>
        <div className={styles.topbarText}>{title}</div>
      </div>

      
      <div className={`${styles.mainbar}  ${i18next.language==='fa' ? "pr-4" :null }`}>
        <div>
          <p>{t('Connect To video Server')}</p>
        </div>
        <div>
          <p className=''>{desc}</p>
        </div>
      </div>
    </>
  )
}

export default ModalTitles
