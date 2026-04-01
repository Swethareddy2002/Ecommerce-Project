import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import Ct from "./Ct.jsx";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

const Search = () => {
  let [searchTerm, setSearchTerm] = useState("");
  let [prods, setProds] = useState([]);
  let [msg, setMsg] = useState("");
  let obj = useContext(Ct);
  let navigate = useNavigate();
  let [f, setF] = useState(false);

  useEffect(() => {
    let x = Cookies.get("logininfo");
    if (x != undefined) {
      let y = JSON.parse(x);
      obj.updstate(y);
    }
  }, []);

  let searchHandler = async () => {
    if (searchTerm.trim() === "") {
      setMsg("Please enter a product name to search");
      setProds([]);
      return;
    }
    try {
      let res = await axios.get(
        `http://localhost:5000/searchprod/${searchTerm}`
      );
      if (res.data.length === 0) {
        setMsg("No products found");
        setProds([]);
      } else {
        setMsg("");
        setProds(res.data);
      }
    } catch  {
      setMsg("Error in searching products");
      setProds([]);
    }
  };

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
        .then((res) => {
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
        })
        .catch(() => setMsg("Error adding to cart"));
    }
  };

  return (
    <div>
      <div style={{ margin: "20px", padding: "20px", backgroundColor: "#f0f0f0", borderRadius: "8px" }}>
        <h2>Search Products</h2>
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Search by product name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                searchHandler();
              }
            }}
            style={{
              padding: "10px",
              fontSize: "16px",
              width: "300px",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
          <button
            onClick={searchHandler}
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Search
          </button>
        </div>
        {msg && (
          <h3 style={{ color: msg.includes("Error") ? "red" : "orange" }}>
            {msg}
          </h3>
        )}
      </div>

      <div className="prodcon">
        {prods.map((item) => {
          return (
            <div className="prod" key={item._id}>
              <img
                src={`http://localhost:5000/prodimgs/${item.img}`}
                alt={item.title}
              />
              <div className="info">
                <h3>{item.title}</h3>
                <p>Cat:{item.cat}</p>
                <p>Price:{item.price}</p>
                <button onClick={() => navigate(`/km/${item._id}`)}>
                  Know More
                </button>
                <button onClick={() => add(item)}>Add to Cart</button>
              </div>
            </div>
          );
        })}
      </div>

      {f && <div className="msgpop">{msg}</div>}
    </div>
  );
};

export default Search;