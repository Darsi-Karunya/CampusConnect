import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register(){
    let[data,setData]=useState({
        name:"",
        email:"",
        password:""
    })

    // one function for all the input boxes (uses the name attribute)
    let handleData=(e)=>{
        setData((prev)=>({...prev,[e.target.name]:e.target.value}))
    }

    let nav=useNavigate()

    let handleSubmit=(e)=>{
        e.preventDefault();
        let accounts=JSON.parse(localStorage.getItem("accounts")) || []
        let exists=accounts.find((a)=>a.email===data.email)
        if(exists){
            alert("This email is already registered")
            return;
        }
        accounts.push(data)
        localStorage.setItem("accounts",JSON.stringify(accounts))
        alert("Student Register Successfully...")
        nav("/login")
    }

    return(
        <div className="d-flex justify-content-center mt-5">
            <form className="w-50 border border-3 p-5 rounded bg-white" onSubmit={handleSubmit}>
                <h1 className="text-center">Register Student</h1>
                <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input type="text" className="form-control" placeholder="Enter your Name" name="name" onChange={handleData} required/>
                </div>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" placeholder="Enter your Email" name="email" onChange={handleData} required/>
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input type="password" className="form-control" placeholder="Enter your Password" name="password" onChange={handleData} required/>
                </div>
                <div className="mb-3">
                    <button className="btn btn-primary w-100">Register</button>
                </div>
            </form>
        </div>
    )
}

export default Register;
