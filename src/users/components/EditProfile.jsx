import { faPen, faPenToSquare, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useContext, useState } from "react";
import { useEffect } from "react";
import { updateUserProfileApi } from "../../services/allApi";
import { serverUrl } from "../../services/serverUrl";
import { toast, ToastContainer } from "react-toastify";
import { userProfileUpdateContext } from "../../context/ContextSearch";

const EditProfile = () => {

  const [offCanvasStatus, setOffCanvasStatus] = useState(false);
    const [preview, setPreview] = useState("");
    const [token, setToken] = useState("");
    const [existingProfileImg, setExistingProfileImg] = useState("");

  const [userDetails,setUserDetails] = useState({
    username: "",
    password: "",
    cPassword: "",
    profile: "",
    bio:""
  })

      const {setUserProfileUpdateStatus} = useContext(userProfileUpdateContext)
  

  const handleUploadImg =(e)=>{
      console.log("inside add");
      setUserDetails({ ...userDetails, profile: e.target.files[0] });   
    const url = URL.createObjectURL(e.target.files[0]);
      setPreview(url);
    
  }
  console.log(userDetails);
  

  const handleReset = ()=>{
    const user = JSON.parse(sessionStorage.getItem("existingUser"));
      setUserDetails({
        username: user.username,
        password: user.password,
        cPassword: user.password,
        bio:user.bio
      });
      setExistingProfileImg(user.profile);
    setPreview("");
  }

  const handleUpdate = async()=>{
    const { username, password, cPassword,bio, profile } = userDetails;
        console.log(username, password, cPassword,bio, profile);
    
        if (!username || !password || !cPassword || !bio) {
            toast.info("Please add complete details...");
        } else {
              if (password != cPassword) {
                   toast.warning("Password Must Match...");
              } else {
                    if (preview) {
                          const reqBody = new FormData();
                          for (let key in userDetails) {
                            reqBody.append(key, userDetails[key]);
                          }
                          const reqHeader = {
                            Authorization: `Bearer ${token}`,
                          };
      
                          const result = await updateUserProfileApi(reqBody, reqHeader);
                          console.log(result);
    
                         if(result.status == 200){
                          toast.success("Profile updated successfully...")
                          sessionStorage.setItem("existingUser",JSON.stringify(result.data))
                          handleReset()
                          setOffCanvasStatus(false)
                          setUserProfileUpdateStatus(result.data)
                         } else{
                            toast.error("Something Went wrong")
                            handleReset()                  
                         }
                      } 
                      else {
                            const reqHeader = {
                              Authorization: `Bearer ${token}`,
                            };
    // console.log(reqBody,reqHeader);
    
                            const result = await updateUserProfileApi(
                              { username, password, profile: existingProfileImg, bio },
                              reqHeader
                            );
                            console.log(result);
    
                            if(result.status == 200){
                              toast.success("Profile updated successfully...")
                              sessionStorage.setItem("existingUser",JSON.stringify(result.data))
                              handleReset()
                              setOffCanvasStatus(false)
                              setUserProfileUpdateStatus(result.data)
                            } else{
                                toast.error("Something Went wrong")
                                handleReset()
                            }
                          }
              }
        }

  }

  useEffect(()=>{
     if (sessionStorage.getItem("token")) {
      const token = sessionStorage.getItem("token");
      setToken(token);
      const user = JSON.parse(sessionStorage.getItem("existingUser"));
      setUserDetails({
        username: user.username,
        password: user.password,
        cPassword: user.password,
        bio:user.bio
      });
      setExistingProfileImg(user.profile);
    }
  },[])

  return (
    <div className="flex justify-end mt-5 md:mt-0">
      <button
        onClick={() => setOffCanvasStatus(true)}
        className="text-blue-600 border-blue-600 rounded p-3 hover:bg-blue-600 hover:text-white"
      >
        {" "}
        <FontAwesomeIcon icon={faPenToSquare} />
        Edit
      </button>

      {offCanvasStatus && (
        <div>
          <div
            className="fixed inset-0 bg-gray-500/75 transition-opacity"
            aria-hidden="true"
          ></div>

          <div className="bg-white h-full w-90 fixed z-50 top-0 left-0">
            <div className="bg-gray-900 px-3 py-4 flex justify-between text-white text-2xl">
              <h1>Edit User Profile</h1>
              <FontAwesomeIcon
                onClick={() => setOffCanvasStatus(false)}
                icon={faXmark}
              />
            </div>

            <div className="flex justify-center items-center flex-col">
              <label htmlFor="profilefile">
                <input onChange={(e)=>handleUploadImg(e)} type="file" id="profilefile" style={{ display: "none" }} />

                { existingProfileImg == "" ? 
                <img
                  src={preview ? preview :"https://static.vecteezy.com/system/resources/thumbnails/018/742/015/small_2x/minimal-profile-account-symbol-user-interface-theme-3d-icon-rendering-illustration-isolated-in-transparent-background-png.png"}
                  style={{ width: "200px", height: "200px" }}
                /> 
                : existingProfileImg.startsWith("https://lh3.googleusercontent.com") ?
                <img
                  src={preview ? preview :existingProfileImg}
                  style={{ width: "200px", height: "200px" }}
                /> 
                :
                <img
                  src={preview ? preview :`${serverUrl}/upload/${existingProfileImg}`}
                  style={{ width: "200px", height: "200px" }}
                /> 

              }

                <div className="bg-yellow-300 z-53 text-white p-4 rounded" style={{marginLeft:"145px",marginTop:"-50px"}}><FontAwesomeIcon icon={faPen} /></div>
              </label>

              <div className="mb-3 mt-5 w-full px-5">
                <input value={userDetails.username} onChange={(e)=>setUserDetails({...userDetails,username:e.target.value})} type="text" placeholder="Username" className="w-full border border-gray-300 placeholder-gray-200 p-2 rounded" />
              </div>

              <div className="mb-3 mt-5 w-full px-5">
                <input value={userDetails.password} onChange={(e)=>setUserDetails({...userDetails,password:e.target.value})} type="text" placeholder="Password" className="w-full border border-gray-300 placeholder-gray-200 p-2 rounded" />
              </div>

              <div className="mb-3 mt-5 w-full px-5">
                <input value={userDetails.cPassword} onChange={(e)=>setUserDetails({...userDetails,cPassword:e.target.value})} type="text" placeholder="Confirm Password" className="w-full border border-gray-300 placeholder-gray-200 p-2 rounded" />
              </div>

              <div className="mb-3 mt-5 w-full px-5">
                <textarea value={userDetails.bio} onChange={(e)=>setUserDetails({...userDetails,bio:e.target.value})} placeholder="Bio" rows={5} className="w-full border border-gray-300 placeholder-gray-200 p-2 rounded"></textarea>
              </div>

              <div className="flex ">
                <button onClick={handleReset} type="button" className="bg-amber-600 text-black p-3 rounded hover:bg-white hover:border hover:border-amber-600 hover:text-amber-600 ">Reset</button>
                 <button onClick={handleUpdate} type="button" className="bg-green-600 text-white p-3 rounded hover:bg-white hover:border hover:border-green-600 hover:text-green-600 ms-4 ">Submit</button>
            </div>


            </div>
          </div>
        </div>
      )}
            <ToastContainer theme="colored" position="top-center" autoClose={2000} />

    </div>
  );
};

export default EditProfile;
