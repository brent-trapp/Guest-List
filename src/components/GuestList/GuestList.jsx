import { API } from "../../App";
import { useState, useEffect } from "react";

async function getGuests(){
    try{
        const response = await fetch(API);
        const guests = await response.json();
        return guests.data;
    }catch (e){
        console.error(e)
        return [];
    }
}

export default function GuestList({setGuest}) {
    const [guestsL, setGuestsL] = useState([]);

    useEffect (()=>{
        const getList = async () => {
        const gList = await getGuests();
        setGuestsL(gList);
        };

        getList();
        },[]);

        console.log(guestsL);

  return (
    <div>
        <h1>Guest List</h1>
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone Number</th>
                </tr>
            </thead>
            <tbody>
                {guestsL.map((guest) => (
                    <tr onClick ={() => setGuest(guest.id)} key = {guest.id}>
                        <td>{guest.name}</td>
                        <td>{guest.email}</td>
                        <td>{guest.phone}</td>
                    </tr>
                ))}
            </tbody>
        </table>
        <p>Select a guest to view more details!</p>
    </div>
  )
}