import { useState } from "react";
import { Navigate } from "react-router-dom";
import starterEvents from "../data";

function MyRegistrations(){
    let user=localStorage.getItem("user")
    let [registrations,setRegistrations]=useState(JSON.parse(localStorage.getItem("registrations")) || [])
    let events=JSON.parse(localStorage.getItem("events")) || starterEvents

    // keep only the registrations of this user
    let mine=registrations.filter((r)=>r.email===user)
    // find the event details for each registration
    let myEvents=mine.map((r)=>events.find((e)=>e.id===r.eventId)).filter((e)=>e)

    // only a logged in student can see this page
    if(localStorage.getItem("role")!=="student"){
        return <Navigate to="/login" />
    }

    let handleCancel=(id)=>{
        let left=registrations.filter((r)=>!(r.email===user && r.eventId===id))
        localStorage.setItem("registrations",JSON.stringify(left))
        setRegistrations(left)
    }

    return(
        <div className="container mt-4">
            <h1>My Registrations</h1>
            {
                myEvents.length>0 ? (
                    myEvents.map((e)=>(
                        <div className="card mb-2" key={e.id}>
                            <div className="card-body d-flex justify-content-between align-items-center">
                                <span>{e.title} - {e.date} - {e.venue}</span>
                                <button className="btn btn-outline-danger btn-sm" onClick={()=>handleCancel(e.id)}>Cancel</button>
                            </div>
                        </div>
                    ))
                ) : (<p>You have not registered for any event.</p>)
            }
        </div>
    )
}

export default MyRegistrations;
