// props are given by the parent component (Home)
function EventCard({title="No Title",category="-----",date="-----",venue="-----",organizer="-----",onRegister,onDelete}){

    return(
        <div className="card" style={{width:"18rem"}}>
            <div className="card-body">
                <h5 className="card-title">{title}</h5>
                <p className="card-text">Category : {category}</p>
                <p className="card-text">Date : {date}</p>
                <p className="card-text">Venue : {venue}</p>
                <p className="card-text">Organizer : {organizer}</p>
                {/* a button is shown only when the parent sends that function */}
                {onRegister && <button className="btn btn-primary w-100" onClick={onRegister}>Register</button>}
                {onDelete && <button className="btn btn-danger w-100" onClick={onDelete}>Delete</button>}
            </div>
        </div>
    )
}

export default EventCard;
