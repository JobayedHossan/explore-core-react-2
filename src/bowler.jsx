import { useState } from 'react'
export default function Bowler() {
    const [bowled, setBowled] = useState(0);
    const [over, setOver] =useState(0);
    const handleBowled =()=>{
        const updatedBowled = bowled + 1;
        const updatedOver = Math.floor(updatedBowled/6);
        setOver(updatedOver);
        setBowled(updatedBowled);
    }
    return (
        <div>
            <h3>player: Bangla Bowler</h3>
            <p><small>Over: {over}</small></p>
            <p>Bowled: {bowled % 6}</p>
            <button onClick={handleBowled}>Bowled</button>
        </div>
    )
}