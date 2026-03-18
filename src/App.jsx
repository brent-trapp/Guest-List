import {useState} from "react";
import GuestDetails from "./components/GuestDetails/GuestDetails";
import GuestList from "./components/GuestList/GuestList";

export const API = "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2512-FTB-CT-WEB-PT/guests"

export default function App() {
  const [guestSelected, setGuestSelected] = useState(null);

  return (
  <>
  {guestSelected ? <GuestDetails guest={guestSelected} setGuest={setGuestSelected} API={API}/>
   : <GuestList setGuest={setGuestSelected} API={API}/>}
  </>
  )
}
