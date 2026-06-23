/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState } from 'react'
import Modal from '../components/Modal'
import styles from '../styles/AddParentChildren.module.css'
import { TbNetwork } from 'react-icons/tb'
import { FaPlusCircle } from 'react-icons/fa'
import { FaMinusCircle } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'
import i18n from '../i18next'

interface AddParentChildrenProps {
  isOpen: boolean
  onClose: () => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dataDefault?: any
  GetParentChildren?: () => void
}

interface RowType {
  firstSelectValue: string
  secondSelectValue: string
  textInputValue: string
}

const AddParentChildren: React.FC<AddParentChildrenProps> = ({
  isOpen,
  onClose,
  dataDefault,
}) => {
  const { t } = useTranslation()
  const [sliderPosition] = useState<number>(7)
  const [formRows, setFormRows] = useState<RowType[]>([
    { firstSelectValue: '', secondSelectValue: '', textInputValue: '' },
  ])
  const [, setClickBtn] = useState<number | null>(null)

  const addRow = (index: number) => {
    setFormRows([
      ...formRows,
      { firstSelectValue: '',
         secondSelectValue: '',
          textInputValue: ''
     },
    ])
    setClickBtn(index)
  }

  const updateValue = (
    rowIndex: number,
    fieldName: keyof RowType,
    newValue: string,
  ) => {
    const newState = [...formRows]
    newState[rowIndex][fieldName] = newValue 
    setFormRows(newState)
  }

  const fieldIsFilled = (index: number) => {
    if (index === 0) {
      return true
    } else {
      return (
        formRows[index - 1].firstSelectValue !== '' &&
        formRows[index - 1].secondSelectValue !== '' &&
        formRows[index - 1].textInputValue.trim() !== ''
      )
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} ref={null} CustomColor="bg-white">
      <div className="relative">
        <div className="px-2 md:px-6 lg:px-8 py-6">
          <div className="flex flex-col mx-auto mt-4">
            {!dataDefault && (
              <div className="switchParent">
                {formRows.map((row, index) => {
                  return (
                    <>
                      <div key={index} className={styles.AllContent}>
                        <button
                          className={`${styles.btn} ${
                            i18n.language === 'fa' ? ' ml-[20px] sm:ml-0 ' : ''
                          } `}
                          key={index}
                          onClick={() => addRow(index)}
                        >
                          {index !== formRows.length - 1 ? (
                            <FaMinusCircle className="text-red-600" />
                          ) : (
                            <FaPlusCircle />
                          )}
                        </button>

                        <span
                          className={`flex items-center  ${
                            i18n.language === 'fa' ? ' ' : ' mr-auto '
                          }`}
                        >
                          <label
                            htmlFor="input-group-1"
                            className={`${styles.labelbox} mr-[-2px]  sm:mr-5  `}
                          >
                            {t('Key')}:
                          </label>

                          <form
                            className={`ml-[20px] sm:ml-0 max-w-sm ${
                              i18n.language === 'fa'
                                ? 'mr-[10px] ml-[30px]'
                                : 'mr-auto '
                            }`}
                          >
                            <select
                              className={styles.selectBox}
                              value={row.firstSelectValue}
                              disabled={!fieldIsFilled(index) }
                              onChange={(e) =>
                                updateValue(
                                  index,
                                  'firstSelectValue',
                                  e.target.value,
                                )
                              }
                            >
                              <option selected>{t('Choose a select')}</option>
                              <option value="First">{t('First')}</option>
                              <option value="Second">{t('Second')}</option>
                            </select>
                          </form>
                        </span>

                        <span
                          className={`flex items-center  mt-3 md:mt-0 mr-auto lg:ml-0 ${
                            i18n.language === 'fa' ? 'mr-6' : ' '
                          }`}
                        >
                          <label
                            htmlFor="input-group-1"
                            className={styles.labelbox}
                          >
                            {t('Operator')}:
                          </label>
                          <form
                            className={` max-w-sm ${
                              i18n.language === 'fa'
                                ? 'mr-[10px] ml-[20px] '
                                : 'mr-auto'
                            }`}
                          >
                            <select
                              className={styles.selectBox}
                              value={row.secondSelectValue}
                              disabled={!fieldIsFilled(index) || row.firstSelectValue === ''}
                              onChange={(e) =>
                                updateValue(
                                  index,
                                  'secondSelectValue',
                                  e.target.value,
                                )
                              }
                            >
                              <option selected>{t('Choose a select')}</option>
                              <option value="Mathematical">
                                {t('Mathematical')}{' '}
                              </option>
                              <option value="Logical">{t('Logical')}</option>
                            </select>
                          </form>
                        </span>

                        <span
                          className={`flex items-center mt-3   xl:mt-0 md:ml-0 lg:ml-0 ${
                            i18n.language == 'fa' ? 'lg:mt-3' : 'lg:mt-0'
                          }`}
                        >
                          <label
                            htmlFor="input-group-1"
                            className={`${styles.labelbox} mr-8 sm:mr-9 lg:mr-3 `}
                          >
                            {t('Value')}:
                          </label>
                          <div className={styles.inputBox}>
                            <div
                              className={`${styles.inputIcon}  ${
                                i18n.language === 'fa' ? ' mr-3' : null
                              }`}
                            >
                              <TbNetwork />
                            </div>
                            <input
                              value={row.textInputValue}
                              disabled={!fieldIsFilled(index) || row.secondSelectValue === ''}
                              onChange={(e) =>
                                updateValue(
                                  index,
                                  'textInputValue',
                                  e.target.value,
                                )
                              }
                              type="text"
                              id="input-group-1"
                              className={`${styles.input} w-[220px] ${
                                i18n.language === 'fa' ? ' mr-4' : null
                              } `}
                              placeholder="192.168.0.1"
                            />
                          </div>
                        </span>
                      </div>
                    </>
                  )
                })}

                <div
                  className="slider"
                  style={{ transform: `translateX(${sliderPosition}rem)` }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default AddParentChildren
