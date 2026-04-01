import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import Ct from "./Ct.jsx";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

const Fashion = () => {
  let [prods, setProds] = useState([]);
  let obj = useContext(Ct);
  let navigate = useNavigate();
  let [msg, setMsg] = useState("");
  let [f, setF] = useState(false);
  let [dl, setDl] = useState(false);

  let del = (id) => {
    let cookieData = Cookies.get("logininfo");
    if (cookieData) {
      let y = JSON.parse(cookieData);
      axios
        .delete(`http://localhost:5000/delprod/${id}`, {
          headers: { authorization: y.token },
        })
        .then(() => {
          setDl(!dl);
        })
        .catch(() => setMsg("Error deleting product"));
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
    axios
      .get("http://localhost:5000/getprodbycat/fashion")
      .then((res) => {
        setProds(res.data);
      })
      .catch(() => setMsg("Error loading products"));
  }, [dl]);

  let add = (item) => {
    let cookieData = Cookies.get("logininfo");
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
      axios
        .post("http://localhost:5000/addcart", pdata, {
          headers: { authorization: y.token },
        })
        .then(() => {
          setMsg("Product added to cart");
          setF(true);
        })
        .catch(() => {
          setMsg("Error adding product");
          setF(true);
        });
    }
  };

  return (
    <div>
      {obj.adminuser ? (
        <button
          onClick={() => navigate("/addprod")}
          style={{
            marginTop: "20px",
            marginLeft: "20px",
            padding: "10px 20px",
            backgroundColor: "#ff6b6b",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Add Product
        </button>
      ) : (
        ""
      )}
      {msg && f && (
        <div className="msgpop">
          {msg}
          <button
            onClick={() => setF(false)}
            style={{ marginLeft: "10px", padding: "0 5px" }}
          >
            X
          </button>
        </div>
      )}
      <h2>Fashion Products</h2>
      <div className="prodcon">
        {prods.map((item) => (
          <div key={item._id} className="prod">
            <div className="prodimg">
              <img src={`http://localhost:5000/prodimgs/${item.img}`} alt={item.title} />
            </div>
            <div className="info">
              <h3>{item.title}</h3>
              <p>Price: ${item.price}</p>
              <p>Category: {item.cat}</p>
              <p>{item.desc}</p>
              <button onClick={() => add(item)}>Add to Cart</button>
              {obj.adminuser ? (
                <div style={{ display: "flex", gap: "10px" }}>
                  <button
                    onClick={() => edit(item._id)}
                    style={{ backgroundColor: "#4CAF50" }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => del(item._id)}
                    style={{ backgroundColor: "#f44336" }}
                  >
                    Delete
                  </button>
                </div>
              ) : (
                ""
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Fashion;