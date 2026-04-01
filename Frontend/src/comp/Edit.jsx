// import axios from "axios"
// import { useState, useEffect,useContext } from "react"
// import { useParams,useNavigate } from "react-router-dom"
// import Cookies from "js-cookie"
// import Ct from "./Ct.jsx"
// import "./Edit.css"
// const Edit = () => {
//   let [data,setData]=useState({"title":"","desc":"","cat":"","price":"" })
//   let [img,setImg]=useState(null)
//   let {id}=useParams()
//   let [f,setF]=useState(false)
//   let navigate=useNavigate()
//   let obj=useContext(Ct)
//   let fun=(e)=>{
//     setData({...data,[e.target.name]:e.target.value})
//   }
//   useEffect(()=>{
//     let info=Cookies.get("logininfo")
//     if(info==undefined){
//       navigate("/login")
//     }
//     else{
//       info=JSON.parse(info)
//       obj.updstate(info)
//       if(info.role!="admin"){
//         navigate("/")
//       } 
//     }
//     axios.get(`http://localhost:5000/getprodbyid/${id}`).then((res)=>{
//       setData(res.data)
//     })
//   },[f]) 
//   let upddet=()=>{
//     let cookieData=Cookies.get("logininfo")   
//     if(!cookieData){
//       let y=JSON.parse(cookieData)
//       let upddata={...data}
//       delete upddata.comm
//       delete upddata.avgrt
//       axios.put("http://localhost:5000/updateprod",...upddata,{"headers":{"authorization":y.token}}).then((res)=>{
//         setF(!f)
//       }).catch(()=>setMsg("Error updating product"))
//     }
//     }

//     let updateImage=()=>{
//       let cookieData=Cookies.get("logininfo")
//       if(!cookieData){
//         let y=JSON.parse(cookieData)
//         let formdata=new FormData()
//         formdata.append("_id",data._id)
//         formdata.append("img",img)
//         axios.put("http://localhost:5000/updateprodimg",formdata,{"headers":{"authorization":y.token}}).then((res)=>{
//           navigate(`/km/${data._id} `)
//         }).catch(()=>setMsg("Error updating product image"))
//       } 
//     }    
//   return (
//     <div className="edit-container">
//       <div className="section">
//         <h1>Update Product Details:</h1>
//         <input type="text" placeholder="Title" value={data.title} onChange={fun} name="title"/><br/>
//         <input type="text" placeholder="Description" value={data.desc} onChange={fun} name="desc"/><br/>
//         <input type="text" placeholder="Category" value={data.cat} onChange={fun} name="cat"/><br/>
//         <input type="number" placeholder="Price" value={data.price} onChange={fun} name="price"/><br/>
//         <button onClick={upddet}>Update Product</button>
//       </div>
//       <div className="section">
//         <h1>Update Prod image</h1>
//          <input type="file" onChange={(e)=>setImg(e.target.files[0])}/><br/>
//         <button type="button" onClick={updateImage}>Update Image</button>
       
//     </div>
//     </div>
//   )
// }


// export default Edit

import axios from "axios";
import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import Ct from "./Ct.jsx";


const Edit = () => {
  const [data, setData] = useState({
    title: "",
    desc: "",
    cat: "",
    price: "",
  });

  const [img, setImg] = useState(null);
  const { id } = useParams();
  const [f, setF] = useState(false);
  const navigate = useNavigate();
  const obj = useContext(Ct);

  const fun = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  /* ---------- LOAD PRODUCT ---------- */
  useEffect(() => {
    let info = Cookies.get("logininfo");

    if (!info) {
      navigate("/login");
      return;
    }

    info = JSON.parse(info);
    obj.updstate(info);

    if (info.role !== "admin") {
      navigate("/");
      return;
    }

    axios
      .get(`http://localhost:5000/getprodbyid/${id}`)
      .then((res) => setData(res.data));
  }, [f, id]);

  /* ---------- UPDATE DETAILS ---------- */
  const upddet = () => {
    const cookieData = Cookies.get("logininfo");

    if (cookieData) {
      const y = JSON.parse(cookieData);

      let upddata = { ...data };
      delete upddata.comm;
      delete upddata.avgrt;

      axios
        .put(
          "http://localhost:5000/updateprod",
          upddata,
          {
            headers: { authorization: y.token },
          }
        )
        .then(() => setF(!f))
        .catch(() => alert("Error updating product"));
    }
  };

  /* ---------- UPDATE IMAGE ---------- */
  const updateImage = () => {
    const cookieData = Cookies.get("logininfo");

    if (cookieData) {
      const y = JSON.parse(cookieData);

      let formdata = new FormData();
      formdata.append("_id", data._id);
      formdata.append("img", img);

      axios
        .put(
          "http://localhost:5000/updateprodimg",
          formdata,
          {
            headers: { authorization: y.token },
          }
        )
        .then(() => navigate(`/km/${data._id}`))
        .catch(() => alert("Error updating image"));
    }
  };

  return (
    <div className="edit-container">
      <div className="edit-section">
      <h1>Update Product Details</h1>

      <input name="title" value={data.title} onChange={fun} placeholder="Title" /><br/>
      <input name="desc" value={data.desc} onChange={fun} placeholder="Description" /><br/>
      <input name="cat" value={data.cat} onChange={fun} placeholder="Category" /><br/>
      <input name="price" value={data.price} onChange={fun} placeholder="Price" /><br/>

      <button onClick={upddet}>Update Product</button>
      </div>

      <div className="edit-section">
      <h1>Update Product Image</h1>

      <input type="file" onChange={(e) => setImg(e.target.files[0])} /><br/>
      <button onClick={updateImage}>Update Image</button>
    </div>
    </div>
  );
};

export default Edit;