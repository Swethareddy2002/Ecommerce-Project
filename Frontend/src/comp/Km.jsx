// import React, { useState, useEffect, useContext } from "react";
// import axios from "axios";
// import { useParams } from "react-router-dom";
// import Rating from "@mui/material/Rating";
// import StarIcon from "@mui/icons-material/Star";
// import Cookies from "js-cookie";
// import Ct from "./Ct.jsx";


// const Km = () => {
//   let { id } = useParams();
//   let [data, setData] = useState(null);
//   let obj = useContext(Ct);
//   let [text, setText] = useState("");
//   let [value, setValue] = useState(5);
//   let [f, setF] = useState(false);

//   useEffect(() => {
//     axios
//       .get(`http://localhost:5000/getprodbyid/${id}`)
//       .then((res) => setData(res.data))
//       .catch(() => console.log("Error fetching product details"));
//   }, [id,f]);

//   let sub = () => {
//     try {
//     let cookieData = Cookies.get("logininfo");

//     if (!cookieData) {
//       alert("Please login to submit a review");
//       return;
//     }
//     const user=JSON.parse(cookieData);  
//       let pdata = {
//         pid: id,
//         uid: user.uid,
//         text: text,
//         rt: value,
//       };

//       await axios.post("http://localhost:5000/addrev", pdata,{"headers":{"authorization":user.token}})
//           setText("");
//           setValue(5);
//           setF(!f);
//         }catch(err){
//             console.log(err);
//           alert("Error submitting review");
//     }
//   };

//   return (
//     <>
//       {data ? (
//         <div>
//           <img
//             src={`http://localhost:5000/prodimgs/${data.img}`}
//             alt="Product"
//           />

//           <p>Title: {data.title}</p>
//           <p>Desc: {data.desc}</p>
//           <p>Category: {data.cat}</p>
//           <p>Price: {data.price}</p>

//           <div>
//             <Rating value={data.avgrt} readOnly precision={0.5} />
//             ({data.avgrt}/{data.comm.length})
//           </div>

//           <button>Add to Cart</button>
//         </div>
//       ) : (
//         <h2 style={{ color: "orangered" }}>Loading...</h2>
//       )}

//       {data &&
//         data.comm.map((v, i) => (
//           <div key={i} style={{ border: "1px solid black", margin: 10, padding: 10 }}>
//             <p>Review: {v.text}</p>
//             <Rating value={v.rt} readOnly precision={0.5} />
//           </div>
//         ))}

//       {obj.state.token !== "" && (
//         <div>
//           <input
//             type="text"
//             placeholder="Enter Review"
//             value={text}
//             onChange={(e) => setText(e.target.value)}
//           />

//           <Rating
//             value={value}
//             precision={0.5}
//             onChange={(e, newValue) => setValue(newValue)}
//             emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
//           />

//           <button onClick={sub}>Submit Review</button>
//         </div>
//       )}
//     </>
//   );
// };

// export default Km;

import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Rating from "@mui/material/Rating";
import StarIcon from "@mui/icons-material/Star";
import Cookies from "js-cookie";
import Ct from "./Ct.jsx";

const Km = () => {
  const { id } = useParams();

  const [data, setData] = useState(null);
  const [text, setText] = useState("");
  const [value, setValue] = useState(5);
  const [f, setF] = useState(false);

  const obj = useContext(Ct);

  /* ---------------- GET PRODUCT ---------------- */
  useEffect(() => {
    axios
      .get(`http://localhost:5000/getprodbyid/${id}`)
      .then((res) => setData(res.data))
      .catch(() => console.log("Error loading product"));
  }, [id, f]);

  /* ---------------- SUBMIT REVIEW ---------------- */
  const sub = async () => {
    try {
      const cookieData = Cookies.get("logininfo");

      if (!cookieData) {
        alert("Please login first");
        return;
      }

      const user = JSON.parse(cookieData);

      const pdata = {
        pid: id,
        uid: user.uid,     // ✅ take uid from cookie
        text: text,
        rt: value,
      };

      await axios.post(
        "http://localhost:5000/addrev",
        pdata,
        {
          headers: {
            authorization: user.token, // ✅ VERY IMPORTANT
          },
        }
      );

      setText("");
      setValue(5);
      setF(!f); // refresh reviews
    } catch (err) {
      console.log(err);
      alert("Error submitting review");
    }
  };

  return (
    <>
      {data ? (
        <div>
          <img
            src={`http://localhost:5000/prodimgs/${data.img}`}
            alt="Product"
            width="250"
          />

          <p>Title: {data.title}</p>
          <p>Desc: {data.desc}</p>
          <p>Category: {data.cat}</p>
          <p>Price: ₹{data.price}</p>

          <div>
            <Rating value={data.avgrt || 0} readOnly precision={0.5} />
            ({data.avgrt}/{data.comm.length})
          </div>

          <button>Add to Cart</button>
        </div>
      ) : (
        <h2 style={{ color: "orangered" }}>Loading...</h2>
      )}

      {/* -------- Reviews -------- */}
      {data &&
        data.comm.map((v, i) => (
          <div
            key={i}
            style={{
              border: "1px solid black",
              margin: 10,
              padding: 10,
            }}
          >
            <p>Review: {v.text}</p>
            <Rating value={v.rt} readOnly precision={0.5} />
          </div>
        ))}

      {/* -------- Add Review -------- */}
      {obj.state.token !== "" && (
        <div>
          <input
            type="text"
            placeholder="Enter Review"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <Rating
            value={value}
            precision={0.5}
            onChange={(e, newValue) => setValue(newValue)}
            emptyIcon={
              <StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />
            }
          />

          <button onClick={sub}>Submit Review</button>
        </div>
      )}
    </>
  );
};

export default Km;