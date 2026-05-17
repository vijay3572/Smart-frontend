import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();
  const [data, setData] = useState({ name: "", phone: "", password: "" });

  const submit = async () => {
    await fetch("http://127.0.0.1:8000/api/register/", {
      method: "POST",
      body: JSON.stringify(data)
    });

    nav("/login");
  };

  return (
    <div style={box}>
      <h2>Register</h2>
      <input placeholder="Name" onChange={e => setData({...data,name:e.target.value})}/>
      <input placeholder="Phone" onChange={e => setData({...data,phone:e.target.value})}/>
      <input placeholder="Password" type="password" onChange={e => setData({...data,password:e.target.value})}/>
      <button onClick={submit}>Register</button>
    </div>
  );
}

const box = { display:"flex",flexDirection:"column",gap:10,width:300,margin:"100px auto" }