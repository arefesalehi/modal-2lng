interface ModalButtonsProps {
  title: string
}

const ModalButtons: React.FC<ModalButtonsProps> = ({ title }) => {
  return (
    <>
      <button
        type="button"
        className="focus:z-10 bg-white hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 me-2 mb-2 px-5 py-2.5 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 font-medium text-gray-900 hover:text-blue-700 dark:hover:text-white dark:text-gray-400 text-sm"
      >
        {title}
      </button>
    </>
  )
}

export default ModalButtons
