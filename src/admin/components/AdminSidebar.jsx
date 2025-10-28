import { faBagShopping, faBook, faGear, faHouse } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { serverUrl } from '../../services/serverUrl'
import { useContext } from 'react'
import { adminProfileUpdateContext } from '../../context/ContextSearch'

const AdminSidebar = () => {

  const [homeStatus,setHomeStatus] = useState(false)
  const [booksStatus,setBooksStatus] = useState(false)
  const [careerStatus,setCareerStatus] = useState(false)
  const [settingsStatus,setSettingsStatus] = useState(false)

  const [adminDetail,setAdminDetail] = useState({
    username:"",
    profile:""
  })


  const navigate = useNavigate()
  const {adminProfileUpdateStatus} = useContext(adminProfileUpdateContext)

  useEffect(()=>{
    // identify path: location.pathname
    if(location.pathname == '/admin-home'){
      setHomeStatus(true)
    }
    else if(location.pathname == '/admin-books'){
      setBooksStatus(true)
    }
    else if(location.pathname == '/admin-career'){
      setCareerStatus(true)
    }
    else if(location.pathname == '/admin-settings'){
      setSettingsStatus(true)
    }else{
      console.log("no such page");
    }

    const user = JSON.parse(sessionStorage.getItem("existingUser"))
    setAdminDetail({username:user.username, profile:user.profile})
  },[adminProfileUpdateStatus])

  const filter = (data)=>{
    console.log(data);
    
    if(data=='home'){
      navigate('/admin-home')
    }
    else if(data=='books'){
      navigate('/admin-books')
    }
    else if(data=='careers'){
      navigate('/admin-career')
    }
    else if (data=='settings'){
      navigate('/admin-settings')
    }
    else{
      navigate('*')
    }
  }

  return (
    <>
      <img src={adminDetail.profile == "" ? "https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"  :  `${serverUrl}/upload/${adminDetail.profile}`} alt="no image" style={{width:'150px', height:'150px'}} />

      <h1 className='mt-5'>{adminDetail.username}</h1>

      <div className='my-5'>
        <div className='mb-3'>
          <input type="radio" name='filter' id='home' />
          <label htmlFor="home" className='ms-3' onClick={()=>filter("home")}> <FontAwesomeIcon icon={faHouse} className='me-3' />Home</label>
        </div>
        <div className='mb-3'>
          <input type="radio" name='filter' id='book'  />
          <label htmlFor="book" className='ms-3' onClick={()=>filter("books")}> <FontAwesomeIcon icon={faBook} className='me-3' />All Books</label>
        </div>
        <div className='mb-3'>
          <input type="radio" name='filter' id='career'  />
          <label htmlFor="career" className='ms-3' onClick={()=>filter("careers")}> <FontAwesomeIcon icon={faBagShopping} className='me-3' />Careers</label>
        </div>
        <div className='mb-3'>
          <input type="radio" name='filter' id='settings'  />
          <label htmlFor="settings" className='ms-3' onClick={()=>filter("settings")}> <FontAwesomeIcon icon={faGear} className='me-3' />Settings</label>
        </div>
      </div>

    </>
  )
}

export default AdminSidebar