import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import {
  faArrowUpRightFromSquare,
  faLocationDot,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { addApplicationApi, getAllJobsApi } from "../../services/allApi";
import { toast, ToastContainer } from "react-toastify";


const Careers = () => {

  const [modelStatus, setModelStatus] = useState(false)
  const [allJobs,setAllJobs] = useState("")
  const [searchKey,setSearchKey] = useState("")
  const [applicationDetails,setApplicationDetails] = useState({
    fullname:"",
    email:"",
    phone:"",
    qualification:"",
    coverletter:"",
    resume:""
  })
  const [jobTitle,setJobTitle] = useState("")
    const [token,setToken] = useState("")


  console.log(applicationDetails);
  

  const getAllJobs = async(searchKey)=>{
    const result = await getAllJobsApi(searchKey)
    if(result.status == 200){
      setAllJobs(result.data)
      // console.log(result)
    }
  }

  const openModal =(title)=>{
    setModelStatus(true)
    setJobTitle(title)
  }

  console.log(jobTitle);
  


  const handleReset = ()=>{
    setApplicationDetails({
       fullname:"",
      email:"",
      phone:"",
      qualification:"",
      coverletter:"",
      resume:""
    })
    document.getElementById("fileInput").value =""
  }


  const handleSubmit = async()=>{
    const {fullname,  qualification, email, phone, coverletter,resume} = applicationDetails

    if(!fullname  || !qualification || !email || !phone || !coverletter || !resume){
      toast.info("Please add complete details...")
    }else{

       const reqHeader = {
        "Authorization":`Bearer ${token}`
      }
     const reqBody = new FormData()

     for(let key in applicationDetails){
      reqBody.append(key , applicationDetails[key])
     }
     reqBody.append("jobTitle",jobTitle)

     const result = await addApplicationApi(reqBody,reqHeader)
     console.log(result);
     
     if(result.status == 200){
      toast.success("Congratulations.... Applied successfully....")
      setModelStatus(false)
      handleReset()
     }else if( result.status == 400){
      toast.warning(result.response.data)
      setModelStatus(false)
      handleReset()
     }else{
      toast.error("SomeThing Went Wrong...")
      setModelStatus(false)
      handleReset()
     }
     
    }
  }

  useEffect(()=>{
    getAllJobs(searchKey)
    if(sessionStorage.getItem("token")){
      setToken(sessionStorage.getItem("token"))
    }
  },[searchKey])

  
  

  return (
    <>
      <Header />
      <div className="flex justify-center items-center flex-col md:px-40 px-10">
        <h1>Careers</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore sit
          laborum sequi ex blanditiis consequuntur doloremque consectetur eos
          quam nulla, cumque incidunt libero vel velit similique voluptatum
          itaque quis asperiores.
        </p>
      </div>

      <div className="p-20">
        <h1 className="text-2xl">Current Openings</h1>

        <div className="flex my-8 w-full justify-center items-center">
          <input
          value={searchKey}
          onChange={e=>setSearchKey(e.target.value)}
            type="text"
            placeholder="Search By Title"
            className="border border-gray-300 placeholder-gray-300 p-2  shadow md:w-1/4 w-1/2"
          />
          <button className="bg-green-800 text-white py-2 px-3 shadow hover:border hover:border-green-800 hover:text-green-800 hover:bg-white ms-2 cursor-pointer">
            Search
          </button>
        </div>

        <div className="py-5 px-20">
          {allJobs?.length>0 ? 
            allJobs?.map((item,index)=>(
              <div className="shadow border border-gray-300" key={index}>
                <div className="grid grid-cols-[8fr_1fr] p-5">
                  <div>
                    <h1>{item?.title}</h1>
                    <hr />
                    <p className="mt-3">
                      <FontAwesomeIcon
                        icon={faLocationDot}
                        className="text-blue-600 me-3"
                      />
                      {item?.location}
                    </p>
                    <p className="mt-3">Job Type: {item?.jType}</p>
                    <p className="mt-3">Salary: {item?.salary}</p>
                    <p className="mt-3">Qualification: {item?.qualification}</p>
                    <p className="mt-3">Experience: {item?.experience}</p>
                    <p className="text-justify">
                      Description : {item?.description}
                    </p>
                  </div>
                  <div className="flex md:justify-center items-start justify-end">
                    <button className="bg-green-800 text-white p-3 rounded ms-3 hover:bg-white hover:border hover:border-green-800 hover:text-green-800 cursor-pointer" onClick={()=>openModal(item?.title)} >
                      Apply <FontAwesomeIcon icon={faArrowUpRightFromSquare}  />
                    </button>
                  </div>
                </div>
              </div>
            ))
          
          :
          <p>No Job Opening!!!!</p>
          }
        </div>

        
      </div>

      { modelStatus && <div
        class="relative z-10"
        aria-labelledby="modal-title"
        role="dialog"
        aria-modal="true"
      >
        <div
          className="fixed inset-0 bg-gray-500/75 transition-opacity"
          aria-hidden="true"
        ></div>

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex md:min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
              {/* title */}
              <div className="bg-gray-900 p-4 flex  sm:px-6 justify-between">
                <h1 className="text-white text-2xl">Application form</h1>
                <FontAwesomeIcon
                  
                  icon={faXmark}
                  className="text-white fa-2x"
                  onClick={()=>setModelStatus(false)}
                />
              </div>

              {/* body */}
              <div className="bg-white px-4 pt-3 pb-4 sm:p-6 sm:pb-4">
                <div className="grid grid-cols-2">
                  <div className="p-3">
                    <div className="mb-3">
                      <input
                        type="text"
                        value={applicationDetails.fullname}
                        onChange={(e)=>setApplicationDetails({...applicationDetails,fullname:e.target.value})}
                        placeholder="Full Name"
                        className="p-2 border border-gray-400 rounded placeholder-gray-500 w-full"
                      />
                    </div>
                    <div className="mb-3">
                      <input
                        type="text"
                        value={applicationDetails.email}
                        onChange={(e)=>setApplicationDetails({...applicationDetails,email:e.target.value})}
                        placeholder="Email Id"
                        className="p-2 border border-gray-400 rounded placeholder-gray-500 w-full"
                      />
                    </div>
                  </div>

                  <div className="p-3">
                    <div className="mb-3">
                      <input
                        type="text"
                       value={applicationDetails.qualification}
                        onChange={(e)=>setApplicationDetails({...applicationDetails,qualification:e.target.value})}
                        placeholder="Qualification"
                        className="p-2 border border-gray-400 rounded placeholder-gray-500 w-full"
                      />
                    </div>
                    <div className="mb-3">
                      <input
                        type="text"
                        value={applicationDetails.phone}
                        onChange={(e)=>setApplicationDetails({...applicationDetails,phone:e.target.value})}
                        placeholder="Phone"
                        className="p-2 border border-gray-400 rounded placeholder-gray-500 w-full"
                      />
                    </div>
                  </div>
                </div>
                <div className="mb-3 px-3 w-full">
                  <textarea
                    
                    value={applicationDetails.coverletter}
                        onChange={(e)=>setApplicationDetails({...applicationDetails,coverletter:e.target.value})}
                    placeholder="Cover Letter"
                    className="p-2 border border-gray-400 rounded placeholder-gray-500 w-full"
                  ></textarea>
                </div>
                <div className="mb-3 px-3 w-full">
                  <p className="text-gray-400">Resume</p>
                  <input
                    type="file"
                    id="fileInput"
                   
                    onChange={(e)=>setApplicationDetails({...applicationDetails,resume:e.target.files[0]})}
                    className=" border border-gray-400 rounded placeholder-gray-500 w-full file:bg-gray-400 file:p-2 file:text-white"
                  />
                </div>
              </div>
              {/* footer of modal */}
              <div class="bg-gray-200 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                <button
                  onClick={handleSubmit}
                  type="button"
                  class="inline-flex w-full justify-center rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-white sm:ml-3 sm:w-auto hover:text-black hover:border hover:border-gray-300"
                >
                  Submit
                </button>
                <button
                  onClick={handleReset}
                  type="button"
                  class="mt-3 inline-flex w-full justify-center rounded-md bg-orange-500 px-3 py-2 text-sm font-semibold text-white shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50 sm:mt-0 sm:w-auto hover:text-black"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>}

        <ToastContainer position="top-center" theme="colored" autoClose={2000}/>
      <Footer />
    </>
  );
};

export default Careers;
