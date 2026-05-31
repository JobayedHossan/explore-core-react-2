import { useState } from "react"

export default function Batsman(){
    const[runs, setRuns] = useState(0);
    const[sixes, setSixes]=useState(0);
    const handleSingles =()=>{
        const updatedRuns = runs + 1;
        setRuns(updatedRuns);
    }
    const handlesSix = ()=>{
        const updatedRuns = runs + 6;
        const updatedSixes = sixes + 1;
        setRuns(updatedRuns);
        setSixes(updatedSixes);
    }
    return(
      <div>
        <h3>player:Bangla Batsman</h3>
        <p><small>Six: {sixes}</small></p>
      {
        runs >50 && <p>Well done!</p>
      }
        <h1>Score: {runs}</h1>
        <button onClick={handleSingles}>singles</button>
        <button onClick={handlesSix}>Six</button>
        <button></button>
      </div>
    )
}