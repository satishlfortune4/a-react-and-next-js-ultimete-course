import { useState } from "react";

export default function TipCalculator(){
    const [bill, setBill] = useState("")
    const [persentage1, setPersentage1] = useState(0)
    const [persentage2, setPersentage2] = useState(0)
    const tip = bill * ((persentage1 + persentage2) / 2 / 100)  
    function handleReset(){
        setBill("")
        persentage1(0)
        persentage2(0)
    }
    return (
        <div>
            <BillInput bill={bill} setBill={setBill} />
            <SelectPersentage bill={persentage1} onSelect={setPersentage1}>How did your like the servises?</SelectPersentage>
            <SelectPersentage bill={persentage2} onSelect={setPersentage2}>How did your friend like the servises?</SelectPersentage>
            <Output bill={bill} tip={tip}/>
            <Reset onReset={handleReset} />     
        </div>
    )
}
function BillInput({bill, setBill}){
    return(
        <>
            <label>How much was Bill?</label>
            <input type="text" placeholder="Bill Value" value={bill} onChange={(e) => setBill(Number(e.target.value))}/>
        </>
    )
}
function SelectPersentage({children, persentage, onSelect}){
    return(
        <>
            <label>{children}</label>     
            <select value={persentage} onChange={(e) => onSelect(Number(e.target.value))}>
                <option value="0">Dissatisfied (0%) </option>
                <option value="5">Dissatisfied (5%) </option>
                <option value="10">Dissatisfied (10%) </option>
                <option value="20">Dissatisfied (20%) </option>
            </select>
        </>
    )
}
function Output({bill, tip}){
 return <p>You pay ₹ {bill + tip} (₹ {bill} + ₹{tip} tip)  </p>   
}
function Reset({onReset}){
    return (
        <button onClick={onReset}>Reset</button>
    )
}
