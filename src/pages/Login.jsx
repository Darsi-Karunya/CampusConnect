import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){
    let[data,setData]=useState({
        email:"",
        password:"",
    })

    let handleData=(e)=>{
        setData((prev)=>({...prev,[e.target.name]:e.target.value}))
    }

    let nav=useNavigate();

    let handleSubmit=(e)=>{
        e.preventDefault();
        // demo admin login (fixed email and password)
        if(data.email==="admin@campusconnect.com" && data.password==="Admin@123"){
            localStorage.setItem("user",data.email)
            localStorage.setItem("name","Admin")
            localStorage.setItem("role","admin")
            alert("Admin Login Successfully...")
            nav("/")
            return;
        }
        let accounts=JSON.parse(localStorage.getItem("accounts")) || []
        let account=accounts.find((a)=>a.email===data.email && a.password===data.password)
        if(account){
            localStorage.setItem("user",account.email)
            localStorage.setItem("name",account.name)
            localStorage.setItem("role","student")
            alert("Login Successfully...")
            nav("/")
        }else{
            alert("Email or Password is wrong. Register first.")
        }
    }

    return(
        <div className="d-flex justify-content-center mt-5">
            <form className="w-50 border border-3 p-5 rounded bg-white" onSubmit={handleSubmit}>
                <h1 className="text-center">Login</h1>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" placeholder="Enter your Email" name="email" onChange={handleData} required/>
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input type="password" className="form-control" placeholder="Enter your Password" name="password" onChange={handleData} required/>
                </div>
                <div className="mb-3">
                    <button className="btn btn-primary w-100">Login</button>
                </div>
            </form>
        </div>
    )
}

export default Login;
