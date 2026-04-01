// import {  useContext, useEffect, useState } from 'react'
// import axios from 'axios'
// // import Ct from './Ct.jsx'
// import { useNavigate } from 'react-router-dom'
// import Cookies from 'js-cookie'

// const Addprod = () => {
//   let [data,setData]=useState({"title":"","cat":"","price":"","desc":"","img":""})
// let [msg,setMsg]=useState("")
// // let obj=useContext(Ct)
// let navigate=useNavigate()

// useEffect(()=>{
//   let info=Cookies.get("logininfo")
//   if(!info)
//   {
//     navigate("/login")
//     return;
//   }
//     info=JSON.parse(info)
//     // obj.updstate(info)
//     if(info.role!="admin")
//     {
//       navigate("/")
//     }
  
// },[])
//   let fun=(e)=>{
//   let {name,value}=e.target
//   setData({...data,[name]:value})
// }
// let fun1=(e)=>{
//   setData({...data,"img":e.target.files[0]})
// }
// let addprod=async()=>{
//   let cookieData=Cookies.get("logininfo")
//   if (!cookieData) {
//     setMsg("Please login to add a product");
//     return;
//   }
//   let user=JSON.parse(cookieData);
//   let formdata=new FormData()
//   for(let key in data)
//   {
//     formdata.append(key,data[key])
//   }
//   try{
//     let res=await axios.post("http://localhost:5000/addprod",formdata,{
//       headers:{
//         "authorization":user.token,
//       }
//     })
//     setMsg(res.data.msg||"Product Added Successfully")
//     setData({"title":"","cat":"","price":"","desc":"","img":""})
//   }
//   catch(err){
//     console.log(err)
//     setMsg("Error in Adding Product")
//   }
// }
  
//   return (
//     <div className='form'>
//       <h2 style={{"color":"green"}}>{msg}</h2>
//       <input type="text" placeholder='Enter Title' name='title' onChange={fun} value={data.title} />
//       <input type="text" placeholder='Enter Price' name='price' onChange={fun} value={data.price} />
//       <textarea name='desc' onChange={fun} value={data.desc} placeholder='Enter Description'></textarea>
//       <select name='cat' onChange={fun} value={data.cat}>
//         <option value="" disabled>Select Category</option>
//         <option value="computers">Computers</option>
//         <option value="mobiles">Mobiles</option>
//         <option value="electrical">Electrical</option>
//         <option value="others">Others</option>
//       </select>
//       <input type="file" name='img' onChange={fun1} />
//       <button onClick={addprod}>Add Product</button>

//     </div>
//   )
// }

// export default Addprod

import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const Addprod = () => {
  const [data, setData] = useState({ title: "", cat: "", price: "", desc: "", img: null });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let info = Cookies.get("logininfo");
    if (!info) return navigate("/login");
    info = JSON.parse(info);
    if (info.role !== "admin") navigate("/");
  }, []);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleFile = (e) => {
    setData({ ...data, img: e.target.files[0] });
  };

  const addProduct = async () => {
    const cookieData = Cookies.get("logininfo");
    if (!cookieData) {
      setMsg("Please login to add a product");
      return;
    }
    const user = JSON.parse(cookieData);

    const formData = new FormData();
    formData.append("title", data.title);
   formData.append("price", data.price ? data.price.replace(/,/g, '') : '');
    formData.append("desc", data.desc);
    formData.append("cat", data.cat);
    if (data.img) formData.append("img", data.img);

    try {
      const res = await axios.post("http://localhost:5000/addprod", formData, {
        headers: {
          "authorization": user.token,
          "Content-Type": "multipart/form-data",
        },
      });
      setMsg(res.data.msg);
      setData({ title: "", cat: "", price: "", desc: "", img: null });
    } catch (err) {
      console.log("Axios error:", err.response?.data || err.message);
      setMsg("Error in Adding Product");
    }
  };

  return (
    <div className="form">
      <h2 style={{ color: "green" }}>{msg}</h2>
      <input type="text" name="title" placeholder="Enter Title" value={data.title} onChange={handleChange} />
      <input type="text" name="price" placeholder="Enter Price" value={data.price} onChange={handleChange} />
      <textarea name="desc" placeholder="Enter Description" value={data.desc} onChange={handleChange}></textarea>
      <select name="cat" value={data.cat} onChange={handleChange}>
        <option value="" disabled>Select Category</option>
        <option value="computers">Computers</option>
        <option value="mobiles">Mobiles</option>
        <option value="electrical">Electrical</option>
        <option value="others">Others</option>
      </select>
      <input type="file" name="img" onChange={handleFile} />
         {data.img && (
        <img
          src={URL.createObjectURL(data.img)}
          alt="Preview"
          width="150"
          style={{ marginTop: "10px" }}
        />
      )}
      <button onClick={addProduct}>Add Product</button>
    </div>
  );
};

export default Addprod;