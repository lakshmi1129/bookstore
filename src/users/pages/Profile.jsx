import React, { useContext, useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../../components/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck, faSquarePlus } from "@fortawesome/free-solid-svg-icons";
import EditProfile from "../components/EditProfile";
import { toast, ToastContainer } from "react-toastify";
import { deleteAUserBookApi, getAllUserBooksApi, getAllUserBroughtBooksApi, uploadBookApi } from "../../services/allApi";
import { serverUrl } from "../../services/serverUrl";
import { userProfileUpdateContext } from "../../context/ContextSearch";

const Profile = () => {
  const [sellStatus,setSellStatus] = useState(true)
  const [soldHistoryStatus,setSoldHistoryStatus] = useState(false)
  const [purchaseStatus,setPurchaseStatus] = useState(false)
  const [bookDetails,setBookDetails]= useState({
     title:"", 
     author:"", 
     noOfPages:"", 
     imageUrl:"",
     price:"",
     dPrice:"",
     abstract:"",
     publisher:"",
     language:"",
     isbn:"",
     category:"",
     uploadedimages:[]
  })
  const [preview,setPreview] = useState("")
  const [previewList,setPreviewList] = useState([])
    const [token,setToken] = useState('')
    const [userDetails,setUserDetails] = useState({
        username: "",
        profile: ""
       
      })
    const [userBooks,setuserBooks] = useState([])
      const [userBroughtBooks,setUserBroughtBooks] = useState([])
  const [deleteStatus,setDeleteStatus] = useState("")





    const {userProfileUpdateStatus} = useContext(userProfileUpdateContext)
      


  const handleUpload =(e)=>{
    console.log(e.target.files[0]);

    const fileArray = bookDetails.uploadedimages
    fileArray.push(e.target.files[0])
    setBookDetails({...bookDetails,uploadedimages:fileArray})

    const url = URL.createObjectURL(e.target.files[0])
    setPreview(url)

    const newArray = previewList
    newArray.push(url)
    setPreviewList(newArray)
    console.log(previewList);
    
    
    
  }
  console.log(bookDetails);

  const handleReset=()=>{
    setBookDetails({title:"", 
     author:"", 
     noOfPages:"", 
     imageUrl:"",
     price:"",
     dPrice:"",
     abstract:"",
     publisher:"",
     language:"",
     isbn:"",
     category:"",
     uploadedimages:[]})
     setPreview("")
     setPreviewList([])
  }

  const handleSubmit = async()=>{
    const {title,author, noOfPages, imageUrl, price, dPrice, abstract, publisher, language, isbn, category, uploadedimages} = bookDetails
     if(!title || !author || !noOfPages || !imageUrl || !price || !dPrice || !abstract ||!publisher || !language || !isbn || !category || uploadedimages.length==0){
        toast.info("Please fill the fields Completly!!!")
     }else{

      const reqHeader = {
        "Authorization":`Bearer ${token}`
      }

      const  reqBody = new FormData()   

      for(let key in bookDetails){
        console.log(key);
        
        if(key !="uploadedimages"){
              reqBody.append(key,bookDetails[key])
        }else{  
          bookDetails.uploadedimages.forEach((item)=>{
            reqBody.append('uploadedimages',item)
          })
        }
      }
       const result = await uploadBookApi(reqBody,reqHeader)
      console.log(result);

      if(result.status == 401){
        toast.warning(result.response.data)
        handleReset()
      }
      else if(result.status == 200){
        toast.success("Book Added Successfully...")
        handleReset()
      }
      else{
        toast.error("Something Went wrong..")
        handleReset()
      }
      


     }
  }

  const getAllUserBooks = async()=>{
    const reqHeader = {
        "Authorization":`Bearer ${token}`
      }
      const result = await getAllUserBooksApi(reqHeader)
      console.log(result);   
      if(result.status == 200){
        setuserBooks(result.data)
      }
  }

   const getAllUserBroughtBooks = async()=>{
    const reqHeader = {
        "Authorization":`Bearer ${token}`
      }
      const result = await getAllUserBroughtBooksApi(reqHeader)
      console.log(result);   
      if(result.status == 200){
        setUserBroughtBooks(result.data)
      }
  }

  console.log(userBooks,userBroughtBooks);

   const deleteBook = async(id)=>{
     const result = await deleteAUserBookApi(id)
     console.log(result);
     if(result.status == 200){
        setDeleteStatus(result.data)
     }   
    }
  

  useEffect(()=>{
    if(sessionStorage.getItem("token")){
      setToken(sessionStorage.getItem("token"))
       const user = JSON.parse(sessionStorage.getItem("existingUser"));
      setUserDetails({
        username: user.username,
        profile: user.profile
      });
    }
  },[userProfileUpdateStatus])

  useEffect(()=>{
    if(soldHistoryStatus == true){
      getAllUserBooks()
    }else if(purchaseStatus == true){
      getAllUserBroughtBooks()
    }else{
      console.log("Default page");
      
    }
  },[soldHistoryStatus,purchaseStatus,deleteStatus])
  

  return (
    <>
      <Header />
      <div style={{ height: "200px" }} className="bg-gray-900"></div>
      <div
        style={{
          width: "230px",
          height: "230px",
          borderRadius: "50%",
          marginLeft: "70px",
          marginTop: "-130px",
        }}
        className="bg-white p-3"
      >
        <img
          src={userDetails.profile =="" ? "https://cdn-icons-png.flaticon.com/512/149/149071.png" : `${serverUrl}/upload/${userDetails.profile}`}
          alt=" no image"
        />
      </div>
      <div className="flex justify-between px-20 mt-5">
        <p className="flex justify-center items-center">
          <span className="text-3xl">{userDetails.username}</span>{" "}
          <FontAwesomeIcon
            icon={faCircleCheck}
            className="text-blue-400 ms-3"
          />
        </p>
        <EditProfile />
      </div>
      <p className="md:px-20 px-5 my-5 text-justify">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore
        explicabo quod vero accusantium? Dignissimos repellendus eveniet vero
        molestias, fugiat excepturi dolores doloribus est recusandae fugit, quas
        aliquam autem minima? Doloremque! Rem, debitis. Consequuntur nam
        sapiente quae tempora odit et, ipsum repellat consequatur unde dolore.
        Ab cupiditate culpa eos necessitatibus, corporis, nam sit aliquam eum,
        qui expedita beatae quisquam blanditiis earum. Quia ipsa fugiat, fuga
        eligendi, quos nesciunt ea facilis maiores distinctio labore alias
        praesentium. Optio fugiat ullam quo totam consequuntur recusandae! Fugit
        sint pariatur aspernatur ut, aut obcaecati voluptatum eaque.
      </p>

      <div className="md:px-40">
        {/* tab */}
        <div className="flex justify-center items-center my-5">
          <p onClick={()=>{setSellStatus(true); setSoldHistoryStatus(false); setPurchaseStatus(false)}} className={sellStatus ? 'p-4 text-blue-600 border-1 border-t border-r border-gray-200 rounded cursor-pointer' : 'p-4 text-black border-b border-gray-200 cursor-pointer'}>Sell Book</p>

          <p onClick={()=>{setSellStatus(false); setSoldHistoryStatus(true); setPurchaseStatus(false)}} className={soldHistoryStatus ? 'p-4 text-blue-600 border-1 border-t border-r border-gray-200 rounded cursor-pointer' : 'p-4 text-black border-b border-gray-200 cursor-pointer'}>User Books</p>
          
          <p onClick={()=>{setSellStatus(false); setSoldHistoryStatus(false); setPurchaseStatus(true)}} className={purchaseStatus ? 'p-4 text-blue-600 border-1 border-t border-r border-gray-200 rounded cursor-pointer' : 'p-4 text-black border-b border-gray-200 cursor-pointer'}>Purchase History</p>
        </div>


        {/* content */}
        {sellStatus && 
            <div className="bg-gray-200 p-10 mt-20"> 
              <h1 className="text-center text-3xl font-medium">Book Details</h1>
              <div className="md:grid grid-cols-2 mt-5 w-full">
                <div className="px-3">
                  <div className="mb-3">
                    <input value={bookDetails.title} type="text" placeholder="Title" className="p-2 bg-white rounded placeholder-gray-300 w-full " onChange={(e)=>setBookDetails({...bookDetails,title:e.target.value})} />
                  </div>
                  <div className="mb-3">
                    <input value={bookDetails.author} type="text" placeholder="Author" className="p-2 bg-white rounded placeholder-gray-300 w-full "   onChange={(e)=>setBookDetails({...bookDetails,author:e.target.value})}/>
                  </div>
                  <div className="mb-3">
                   <input value={bookDetails.noOfPages} type="text" placeholder="No. of Pages" className="p-2 bg-white rounded placeholder-gray-300 w-full "  onChange={(e)=>setBookDetails({...bookDetails,noOfPages:e.target.value})} />
                   </div>
                   <div className="mb-3">
                     <input value={bookDetails.imageUrl} type="text" placeholder="Image URL" className="p-2 bg-white rounded placeholder-gray-300 w-full "  onChange={(e)=>setBookDetails({...bookDetails,imageUrl:e.target.value})} />
                   </div>
                   <div className="mb-3">
                      <input value={bookDetails.price} type="text" placeholder="Price" className="p-2 bg-white rounded placeholder-gray-300 w-full "  onChange={(e)=>setBookDetails({...bookDetails,price:e.target.value})} />
                    </div>
                    <div className="mb-3">
                       <input value={bookDetails.dPrice} type="text" placeholder="Discount Price" className="p-2 bg-white rounded placeholder-gray-300 w-full "  onChange={(e)=>setBookDetails({...bookDetails,dPrice:e.target.value})} />
                    </div>
                    <div className="mb-3">
                       <textarea value={bookDetails.abstract} rows={5} placeholder="Abstract" className="p-2 bg-white rounded placeholder-gray-300 w-full"  onChange={(e)=>setBookDetails({...bookDetails,abstract:e.target.value})}></textarea>
                    </div>
                </div>
                <div>
                   <div className="mb-3">
                    <input value={bookDetails.publisher} type="text" placeholder="Publisher" className="p-2 bg-white rounded placeholder-gray-300 w-full "  onChange={(e)=>setBookDetails({...bookDetails,publisher:e.target.value})} />
                  </div>
                   <div className="mb-3">
                    <input value={bookDetails.language} type="text" placeholder="Language" className="p-2 bg-white rounded placeholder-gray-300 w-full "  onChange={(e)=>setBookDetails({...bookDetails,language:e.target.value})} />
                  </div>
                   <div className="mb-3">
                    <input value={bookDetails.isbn} type="text" placeholder="ISBN" className="p-2 bg-white rounded placeholder-gray-300 w-full "  onChange={(e)=>setBookDetails({...bookDetails,isbn:e.target.value})} />
                  </div>
                   <div className="mb-3">
                    <input value={bookDetails.category} type="text" placeholder="Category" className="p-2 bg-white rounded placeholder-gray-300 w-full "  onChange={(e)=>setBookDetails({...bookDetails,category:e.target.value})} />
                  </div>

                   <div className="mb-3 flex justify-center items-center w-full mt-10">
                    {!preview ? 
                       <label htmlFor="imageFile">
                          <input type="file" id="imageFile" style={{display:'none'}} onChange={(e)=>handleUpload(e)} />
                          <img src="https://www.pngkit.com/png/full/129-1298005_png-file-upload-image-icon-png.png" alt="No image" style={{width:'200px',height:'200px'}} />
                        </label> :
                        <img src={preview} alt="No image" style={{width:'200px',height:'200px'}} /> 
                    }
                  </div>

                 {preview && <div className="flex justify-center items-center">
                    {previewList?.map((item)=>(<img src={item} alt="no image" style={{width:'70px',height:'70px'}} className="me-2" />))}
                    <label htmlFor="imageFile">
                          <input type="file" id="imageFile" style={{display:'none'}} onChange={(e)=>handleUpload(e)} />
                        <FontAwesomeIcon icon={faSquarePlus} className="fa-2x shadow ms-3" />
                    </label>

                  </div>}


                </div>
            </div>
            <div className="flex justify-end">
                <button onClick={handleReset} className="bg-amber-600 text-black p-3 rounded hover:bg-white hover:border hover:border-amber-600 hover:text-amber-600 ">Reset</button>
                 <button onClick={handleSubmit} className="bg-green-600 text-white p-3 rounded hover:bg-white hover:border hover:border-green-600 hover:text-green-600 ms-4 ">Submit</button>
            </div>
          </div>}



        {soldHistoryStatus && 
          <div className="p-10 my-20 shadow rounded"> 
             { userBooks ?.length>0 ? 
             userBooks?.map((item)=>(
                  <div className="bg-gray-200 p-4 rounded mt-3">
                      <div className="md:grid grid-cols-[3fr_1fr]">
                      <div>
                        <h1>{item?.title}</h1>
                        <h2>{item?.author}</h2>
                        <h3 className="text-blue-600">$ {item?.dPrice}</h3>
                        <p>{item?.abstract}</p>
                        <div className="flex">
                         { item?.status =="pending" ? <img src="https://psdstamps.com/wp-content/uploads/2022/04/round-pending-stamp-png.png" alt="no image"style={{height:'70px', width:'70px'}} />
                          : item?.status =="approved" ?
                          <img src="https://static.vecteezy.com/system/resources/previews/024/382/871/non_2x/approved-sign-symbol-icon-label-stamp-green-round-design-transparent-background-free-png.png" alt="no image"style={{height:'70px', width:'70px'}} />
                          :
                          <img src="https://png.pngtree.com/png-clipart/20250107/original/pngtree-circle-sold-red-stamp-with-texture-vector-png-image_19293935.png" alt="no image"style={{height:'70px', width:'70px'}} />}

                        </div>
                      </div>
                      <div className="px-4">
                        <img src={item?.imageUrl} alt="no image" className="w-full" style={{height:'300px'}} />
                        <div className="flex justify-end mt-4">
                          <button onClick={()=>deleteBook(item?._id)} className="p-2 rounded bg-red-600 text-white hover:bg-gray-200 hover:text-red-600 hover:border hover:border-red-600">Delete</button>
                        </div>
                      </div>
                      </div>
                    </div>
                  ))
             
                  :
              <div className=" flex justify-center items-center flex-col">
                <img src="https://i.pinimg.com/originals/b4/13/34/b41334a036d6796c281a6e5cbb36e4b5.gif" alt=" No book" style={{width:'200px',height:'200px'}} />
                <p className="text-red-600 text-2xl">No book Added yet</p>
              </div>}
          </div>}
      
      
      
       {purchaseStatus && 
       <div className="p-10 my-20 shadow rounded"> 
              {userBroughtBooks?.length >0 ? 
              userBroughtBooks?.map((item)=>(
                <div className="bg-gray-200 p-4 rounded">
                                <div className="md:grid grid-cols-[3fr_1fr]">
                                <div>
                                  <h1>{item?.title}</h1>
                                  <h2>{item?.author}</h2>
                                  <h3 className="text-blue-600">$ {item?.dPrice}</h3>
                                  <p>{item?.abstract}</p>
                                  <div className="flex">
                                      { item?.status =="pending" ? <img src="https://psdstamps.com/wp-content/uploads/2022/04/round-pending-stamp-png.png" alt="no image"style={{height:'70px', width:'70px'}} />
                                        : item?.status =="approved" ?
                                        <img src="https://static.vecteezy.com/system/resources/previews/024/382/871/non_2x/approved-sign-symbol-icon-label-stamp-green-round-design-transparent-background-free-png.png" alt="no image"style={{height:'70px', width:'70px'}} />
                                        :
                                        <img src="https://png.pngtree.com/png-clipart/20250107/original/pngtree-circle-sold-red-stamp-with-texture-vector-png-image_19293935.png" alt="no image"style={{height:'70px', width:'70px'}} />}

                                  </div>
                                </div>
                                <div className="px-4">
                                  <img src={item?.imageUrl} alt="no image" className="w-full" style={{height:'300px'}} />
                                  <div className="flex justify-end mt-4">
                                    <button className="p-2 rounded bg-red-600 text-white hover:bg-gray-200 hover:text-red-600 hover:border hover:border-red-600">Delete</button>
                                  </div>
                                </div>
                                </div>
                              </div>
                              ))
             
                  :
              <div className=" flex justify-center items-center flex-col">
                <img src="https://i.pinimg.com/originals/b4/13/34/b41334a036d6796c281a6e5cbb36e4b5.gif" alt=" No book" style={{width:'200px',height:'200px'}} />
                <p className="text-red-600 text-2xl">No book purchased yet</p>
              </div>}
          </div>
       }


      </div>

      <ToastContainer theme="colored" position="top-center" autoClose={2000}/>

      <Footer />
    </>
  );
};

export default Profile;
