import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import starterEvents from "../data";

function AddEvent(){
    let[title,setTitle]=useState("");
    let[category,setCategory]=useState("");
    let[date,setDate]=useState("");
    let[venue,setVenue]=useState("");
    let[organizer,setOrganizer]=useState("");

    let nav=useNavigate();

    // only admin can add events, others go to login page
    if(localStorage.getItem("role")!=="admin"){
        return <Navigate to="/login" />
    }

    function handleSubmit(e){
        e.preventDefault();
        let events=JSON.parse(localStorage.getItem("events")) || starterEvents
        let newEvent={id:Date.now(),title:title,category:category,date:date,venue:venue,organizer:organizer}
        events.push(newEvent)
        localStorage.setItem("events",JSON.stringify(events))
        alert("Event Added Successfully...")
        nav("/")
    }

    return(
        <div className="d-flex justify-content-center mt-5">
            <form className="w-50 border border-3 p-5 rounded bg-white" onSubmit={handleSubmit}>
                <h1 className="text-center">Add Event</h1>
                <div className="mb-3">
                    <input type="text" className="form-control" placeholder="Enter event title" onChange={(e)=>{setTitle(e.target.value)}} required/>
                </div>
                <div className="mb-3">
                    <input type="text" className="form-control" placeholder="Enter category" onChange={(e)=>{setCategory(e.target.value)}} required/>
                </div>
                <div className="mb-3">
                    <input type="date" className="form-control" onChange={(e)=>{setDate(e.target.value)}} required/>
                </div>
                <div className="mb-3">
                    <input type="text" className="form-control" placeholder="Enter venue" onChange={(e)=>{setVenue(e.target.value)}} required/>
                </div>
                <div className="mb-3">
                    <input type="text" className="form-control" placeholder="Enter organizer" onChange={(e)=>{setOrganizer(e.target.value)}} required/>
                </div>
                <button className="btn btn-primary w-100">Add Event</button>
            </form>
        </div>
    )
}

export default AddEvent;
