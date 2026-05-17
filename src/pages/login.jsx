import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const [data, setData] = useState({ phone: "", password: "" });

  const submit = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/login/", {
      method: "POST",
      body: JSON.stringify(data)
    });

    const d = await res.json();

    localStorage.setItem("user", JSON.stringify(d));
    nav("/");
  };

  return (
    <div style={box}>
      <h2>Login</h2>
      <input placeholder="Phone" onChange={e => setData({...data,phone:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={e => setData({...data,password:e.target.value})}/>
      <button onClick={submit}>Login</button>
    </div>
  );
}

const box = { display:"flex",flexDirection:"column",gap:10,width:300,margin:"100px auto" }