import DepartmentContact from "../Components/Contact/DepartmentContact"
import HolidaysObserved from "../Components/Contact/HolidaysObserved"
import ContactWithModal from '../Components/Contact/ContactWithModal'
const ContactUs = () => {
  return (
    <div className='mt-8'>
    <ContactWithModal />
     <DepartmentContact />
    <HolidaysObserved />
   
    </div>
  )
}

export default ContactUs