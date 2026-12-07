import {useEffect} from 'react'
import {useStore} from './store/StoreContext.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import AdminAccess from './components/AdminAccess.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Academics from './pages/Academics.jsx'
import Admissions from './pages/Admissions.jsx'
import CampusLife from './pages/CampusLife.jsx'
import NewsEvents from './pages/NewsEvents.jsx'
import Contact from './pages/Contact.jsx'
import ApplicantDashboard from './portals/ApplicantDashboard.jsx'
import StudentPortal from './portals/StudentPortal.jsx'
import Registration from './portals/Registration.jsx'

export default function App(){
  const {page,toast,setPage}=useStore();
  useEffect(()=>{
    if(window.location.pathname.replace(/\/+$/,'')==='/admin') setPage('admin')
  },[setPage]);
  const render=()=>{
    switch(page){
      case 'about':return <About/>;
      case 'academics':return <Academics/>;
      case 'admissions':return <Admissions/>;
      case 'campus':return <CampusLife/>;
      case 'news':return <NewsEvents/>;
      case 'contact':return <Contact/>;
      case 'applicant':return <ApplicantDashboard/>;
      case 'admin':return <AdminAccess/>;
      case 'student':return <StudentPortal/>;
      case 'register':return <Registration/>;
      default:return <Home/>
    }
  }
  return <><Navbar/>{render()}<Footer/>{toast&&<div className='toast'>{toast}</div>}</>
}