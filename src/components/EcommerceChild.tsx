
import React, { useState } from 'react'
import { FiPlusSquare } from 'react-icons/fi'
import Box from '../components/Box'
import AddParentChildren from '../components/AddParentChildren'
import { useTranslation } from 'react-i18next'



const EcommerceChild: React.FC = () => {

  const [isOpen, setisOpen] = useState<boolean>(false)
  const { i18n } = useTranslation()

  const changeLanguage = (lng: 'en' | 'fa') => {
    i18n.changeLanguage(lng)
  }

  
  return (
    <div className="mb-10">
      <div className="flex flex-wrap justify-center items-center gap-10 m-10"></div>
      <form className="flex flex-wrap justify-center items-center">
        <select onChange={(e) => changeLanguage(e.target.value as 'en' | 'fa' )}  className="block bg-gray-50 dark:bg-gray-700 p-2.5 border border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-500 rounded-lg focus:ring-blue-500 dark:focus:ring-blue-500 w-[90px] text-gray-900 dark:text-white text-sm dark:placeholder-gray-400">
         
          <option value="en" onClick={() => changeLanguage('en')}>
            english
          </option>
           <option value="fa" onClick={() => changeLanguage('fa')}>
            persian
          </option>
        </select>
      </form>

      <Box
        DynamicNUM={false}
        icon={<FiPlusSquare />}
        title={''}
        iconBg={''}
        iconColor={null}
        Number={null}
        className="mx-auto"
        iconSize={'text-3xl '}
        iconLoc={' flex justify-center items-center mt-40 '}
        customfunc={() => setisOpen(true)}
      />
      <AddParentChildren onClose={() => setisOpen(false)} isOpen={isOpen} />
    </div>
  )
}

export default EcommerceChild
