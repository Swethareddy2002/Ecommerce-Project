import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import Ct from "./Ct.jsx";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

const Mobiles = () => {
  let [prods, setProds] = useState([]);
  let obj = useContext(Ct);
  let navigate = useNavigate();
  let [msg, setMsg] = useState("");
  let [f, setF] = useState(false);
  let [dl, setDl] = useState(false);

  let del = (id) => {
    let cookieData=Cookies.get("logininfo")
    if(cookieData){
      let y=JSON.parse(cookieData)
      axios.delete(`http://localhost:5000/delprod/${id}`, {"headers": {"authorization": y.token}}).then(() => {
        setDl(!dl);
      }).catch(()=>setMsg("Error deleting product"));
    }
  };

  let edit = (id) => {
    navigate(`/updprod/${id}`);
  };

  useEffect(() => {
    let x = Cookies.get("logininfo");
    if (x != undefined) {
      let y = JSON.parse(x);
      obj.updstate(y);
    }
    axios.get("http://localhost:5000/getprodbycat/mobiles").then((res) => {
      setProds(res.data);
    }).catch(()=>setMsg("Error loading products"));
  }, [dl]); // eslint-disable-line react-hooks/exhaustive-deps

  let add = (item) => {
    let cookieData=Cookies.get("logininfo")
    if (!cookieData || cookieData == "") {
      navigate("/login");
    } else {
      let y = JSON.parse(cookieData);
      let pdata = {
        uid: y.uid,
        pid: item._id,
        title: item.title,
        price: item.price,
        img: item.img,
      };
      axios.post("http://localhost:5000/addcart", pdata, {"headers":{"authorization":y.token}}).then((res) => {
        setMsg(res.data.msg);
        if (res.data.count != undefined) {
          obj.updstate({ count: res.data.count });
          let x = Cookies.get("logininfo");
          let y2 = JSON.parse(x);
          Cookies.set(
            "logininfo",
            JSON.stringify({ ...y2, count: res.data.count })
          );
        }
        setF(true);
        setTimeout(() => {
          setF(false);
        }, 2000);
      }).catch(()=>setMsg("Error adding to cart"));
    }
  };

  return (
    <div className="prodcon">
      {prods.map((item) => {
        return (
          <div className="prod" key={item._id}>
            <img src={`http://localhost:5000/prodimgs/${item.img}`} alt={item.title} />
            <div className="info">
              <h3>{item.title}</h3>
              <p>Cat:{item.cat}</p>
              <p>Price:{item.price}</p>
              <button onClick={() => navigate(`/km/${item._id}`)}>Know More</button>
              <button onClick={() => add(item)}>Add to Cart</button>
              {obj.state.role == "admin" && (
                <>
                  <button onClick={() => edit(item._id)}>Edit</button>
                  <button onClick={() => del(item._id)}>Delete</button>
                </>
              )}
            </div>
          </div>
        );
      })}
      {f && <div className="msgpop">{msg}</div>}
    </div>
  );
};

export default Mobiles;