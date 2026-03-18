import { API } from "../../App";
import { useState, useEffect } from "react";

async function getGuestDetails(id){
    try{
        const response = await fetch(API + "/" + id);
        const guest = await response.json();
        return guest.data;
    }catch (e){
        console.error(e)
        return null;
    }
}

function GuestDetails({setGuest, guest}) {
    const [guestId, setGuestId] = useState(null);

    useEffect(() =>{
            const getGuest = async () => {
            const G = await getGuestDetails(guest);
            setGuestId(G);
            }
            getGuest();
        }, [guest]);

    if(!guestId){
        return <p>loading...</p>
    }

    return(
    <div>
        <h1>Guest Details</h1>
        <table>
            <tr>
                <td>Name:</td>
                <td>{guestId.name}</td>
            </tr>
            <tr>
                <td>Email:</td>
                <td>{guestId.email}</td>
            </tr>
            <tr>
                <td>Phone:</td>
                <td>{guestId.phone}</td>
            </tr>
            <tr>
                <td>Bio:</td>
                <td>{guestId.bio}</td>
            </tr>
            <tr>
                <td>Profession:</td>
                <td>{guestId.job}</td>
            </tr>
        </table>
        <button onClick = {() => setGuest(null)}>Return to guest list</button>
    </div>
  
)}

export default GuestDetails