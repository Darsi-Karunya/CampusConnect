import { Link, useNavigate } from "react-router-dom";

function Navbar(){
    // if a user is logged in, his email is saved in localStorage
    let user=localStorage.getItem("user")
    let name=localStorage.getItem("name")
    let role=localStorage.getItem("role")

    let nav=useNavigate()

    let handleLogout = () =>{
        localStorage.removeItem("user");
        localStorage.removeItem("name");
        localStorage.removeItem("role");
        nav("/")
    }

    return(
        <>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container">
                    <Link className="navbar-brand" to="/">
                        <i className="fa-solid fa-bolt" style={{color:"#FFC107"}}></i> CampusConnect
                    </Link>
                    <div className="d-flex gap-3">
                        <Link className="nav-link" to="/">Home</Link>
                        {
                            user ? (<>
                                {/* Add Event only for admin, My Registrations only for student */}
                                {role==="admin" && <Link className="nav-link" to="/add-event">Add Event</Link>}
                                {role==="student" && <Link className="nav-link" to="/my-registrations">My Registrations</Link>}
                                <span className="nav-link fw-bold">{name} ({role})</span>
                                <button className="btn btn-outline-danger btn-sm" onClick={()=>handleLogout()}>Logout</button>
                            </>) : (<>
                                <Link className="nav-link" to="/login">Login</Link>
                                <Link className="nav-link" to="/register">Register</Link>
                            </>)
                        }
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar;
