import React, {  createContext } from 'react'
import { useState } from 'react'


export const searchKeyContext = createContext("")
export const adminProfileUpdateContext = createContext("")
export const userProfileUpdateContext = createContext("")


const ContextSearch = ({children}) => {
    const [searchKey,setSearchKey] = useState("")
    const [adminProfileUpdateStatus,setAdminProfileUpdateStatus] = useState({})
    const [userProfileUpdateStatus,setUserProfileUpdateStatus] = useState({})


  return (
    <userProfileUpdateContext.Provider value={{userProfileUpdateStatus,setUserProfileUpdateStatus}}>
      <adminProfileUpdateContext.Provider value={{adminProfileUpdateStatus,setAdminProfileUpdateStatus}}>
        <searchKeyContext.Provider value={{searchKey,setSearchKey}}>
            {
                children
            }
        </searchKeyContext.Provider>
      </adminProfileUpdateContext.Provider>
    </userProfileUpdateContext.Provider>
  )
}

export default ContextSearch