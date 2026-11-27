import { useState } from "react";
import { useNavigate } from "react-router-dom";
import EventCard from "../components/EventCard";
import starterEvents from "../data";

function Home(){
    let [search,setSearch]=useState("");
    let nav=useNavigate();

    let role=localStorage.getItem("role")

    // read the events saved in the browser (localStorage). If nothing is saved, use the starter events
    let [data,setData]=useState(JSON.parse(localStorage.getItem("events")) || starterEvents)

    let filterEvent=data.filter((event)=>{
        return event.title.toLowerCase().includes(search.toLowerCase())
    })

    let handleRegister=(event)=>{
        let user=localStorage.getItem("user")
        if(!user){
            alert("Please login first...")
            nav("/login")
            return;
        }
        let registrations=JSON.parse(localStorage.getItem("registrations")) || []
        // check if this user already registered for this event
        let already=registrations.find((r)=>r.email===user && r.eventId===event.id)
        if(already){
            alert("You already registered for this event")
            return;
        }
        registrations.push({email:user,eventId:event.id})
        localStorage.setItem("registrations",JSON.stringify(registrations))
        alert("Registered Successfully...")
    }

    let handleDelete=(id)=>{
        if(!window.confirm("Delete this event?")){
            return;
        }
        let left=data.filter((e)=>e.id!==id)
        localStorage.setItem("events",JSON.stringify(left))
        setData(left)
        // also remove the registrations of this event
        let registrations=JSON.parse(localStorage.getItem("registrations")) || []
        let leftRegistrations=registrations.filter((r)=>r.eventId!==id)
        localStorage.setItem("registrations",JSON.stringify(leftRegistrations))
    }

    let container={
        display:"flex",
        justifyContent:"flex-start",
        gap:"10px",
        flexWrap:"wrap",
        marginTop:"20px"
    }

    return(
        <div className="container mt-4">
            <label>Search For Event :</label>
            <input type="text" className="form-control w-50" value={search} onChange={(e)=>setSearch(e.target.value)} />
            <div style={container}>
            {
                filterEvent.length>0 ?
                (filterEvent.map((e)=>(
                    <EventCard title={e.title} category={e.category} date={e.date} venue={e.venue} organizer={e.organizer} onRegister={role!=="admin" ? ()=>handleRegister(e) : undefined} onDelete={role==="admin" ? ()=>handleDelete(e.id) : undefined} key={e.id}/>
                ))) : (<h1 align="center">No Event Found</h1>)
            }
            </div>
        </div>
    )
}

export default Home;
