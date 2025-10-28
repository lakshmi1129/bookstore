import { commonApi } from "./commonApi"
import { serverUrl } from "./serverUrl"



// register- POST,reqBody , contentType- application/json
export const registerApi = async (reqBody)=>{
    return await commonApi("POST",`${serverUrl}/register`,reqBody)
}

// Login- POST,reqBody
export const loginApi = async (reqBody)=>{
    return await commonApi("POST",`${serverUrl}/login`,reqBody)
}

// google Login- POST,reqBody
export const googleLoginApi = async (reqBody)=>{
    return await commonApi("POST",`${serverUrl}/google-login`,reqBody)
}

// get home book
export const homeBookApi = async ()=>{
    return await commonApi("GET",`${serverUrl}/all-home-books`,'')
}


// -----------------------USER-------------------------------

// upload a book
export const uploadBookApi = async (reqBody,reqHeader)=>{
    return await commonApi("POST",`${serverUrl}/add-book`,reqBody,reqHeader)
}

// get all book
export const getAllBookApi = async (searchKey,reqHeader)=>{
    // query-  baseURL?key=value
    return await commonApi("GET",`${serverUrl}/all-books?search=${searchKey}`,'',reqHeader)
}

// get a view book
export const getViewBookApi = async (id)=>{
    return await commonApi("GET",`${serverUrl}/view-book/${id}`,'')
}

// get all job
export const getAllJobsApi = async (searchKey)=>{
    return await commonApi("GET",`${serverUrl}/all-jobs?search=${searchKey}`)
}

// add  job application
export const addApplicationApi = async (reqBody,reqHeader)=>{
    return await commonApi("POST",`${serverUrl}/apply-job`,reqBody,reqHeader)
}

// update user profile
export const updateUserProfileApi = async (reqBody, reqHeader) => {
    return await commonApi('PUT', `${serverUrl}/user-profile-update`, reqBody, reqHeader)
}


// get all user books
export const getAllUserBooksApi = async (reqHeader)=>{
    return await commonApi("GET",`${serverUrl}/user-books`,"",reqHeader)
}

// get all user brought books
export const getAllUserBroughtBooksApi = async (reqHeader)=>{
    return await commonApi("GET",`${serverUrl}/user-brought-books`,"",reqHeader)
}

//api to get delete a user books
export const deleteAUserBookApi = async (id) => {
    return await commonApi('DELETE', `${serverUrl}/delete-user-books/${id}`)

}

//api to make payment
export const makePaymentApi = async (reqBody,reqHeader) => {
    return await commonApi('PUT', `${serverUrl}/make-payment`,reqBody,reqHeader)
}









// ...........................ADMIN.......................................

// get all books admin
export const getAllAdminBookApi = async (reqHeader)=>{ 
    return await commonApi("GET",`${serverUrl}/admin-all-books`,'',reqHeader)
}

// Approve books
export const approveBookApi = async (reqBody,reqHeader)=>{ 
    return await commonApi("PUT",`${serverUrl}/approve-book`,reqBody,reqHeader)
}

// get all Users 
export const getAllUserApi = async (reqHeader)=>{
    return await commonApi("GET",`${serverUrl}/all-users`,'',reqHeader)
}

// api to add job
export const addJobApi = async (reqBody)=>{ 
    return await commonApi("POST",`${serverUrl}/add-job`,reqBody)
}

// delete a job
export const deleteAJobApi = async (id)=>{
    return await commonApi("DElETE",`${serverUrl}/delete-job/${id}`)
}

// get all Applications 
export const getAllApplicationApi = async ()=>{
    return await commonApi("GET",`${serverUrl}/all-application`)
}

// update admin profile
export const updateProfileApi = async (reqBody,reqHeader)=>{
    
    return await commonApi("PUT",`${serverUrl}/admin-profile-update`,reqBody,reqHeader)
}

