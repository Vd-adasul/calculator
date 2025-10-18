import React ,{useState} from 'react'
import Button from './Button'
import Display from './Display'

const Calculator = () => {

  const [displayState, setDisplayState] = useState("")

  const handlebuttonClick = (value) => {
    if (value === "AC") {
      setDisplayState("")
      return
    }
    if (value === "C") {
      setDisplayState(displayState.slice(0, -1))
      return
    }
    if (value === "=") {
      try {
        const result = Function(`'use strict'; return (${displayState})`)();
        setDisplayState(String(result))
      } catch (error) { 
        setDisplayState("Error")
      }
      return
    }
    if (value === "+/-") {
      if (displayState) {
        if (displayState.startsWith("-")) {
          setDisplayState(displayState.slice(1))
        } else {
          setDisplayState("-" + displayState)
        }
      }
      return
    }
    setDisplayState(displayState + value)
  }
    return (
      <div>
        <div className="Main_one flex flex-col flex-1 w-90 m-10 mx-auto bg-[#1C1C1C] rounded-lg shadow-lg  h-140">
          <Display display = {displayState}/>
          <div className="Buttons flex flex-1 flex-col">
            <div className="Button_row_1 flex flex-1 justify-around">
              <Button onClick = {handlebuttonClick} color={"#D4D4D2"} a ={"AC"}/> 
              <Button onClick = {handlebuttonClick} color={"#D4D4D2"} a ={"+/-"}/> 
              <Button onClick = {handlebuttonClick} color={"#D4D4D2"} a ={"%"}/> 
              <Button onClick = {handlebuttonClick} color={"#FF9500"} a ={"/"}/> 
            </div>

            <div className="Button_row_2 flex flex-1 justify-around">
              <Button onClick = {handlebuttonClick} color={"#505050"} a ={"7"}/> 
              <Button onClick = {handlebuttonClick} color={"#505050"} a ={"8"}/> 
              <Button onClick = {handlebuttonClick} color={"#505050"} a ={"9"}/> 
              <Button onClick = {handlebuttonClick} color={"#FF9500"} a ={"*"} />
            </div>
            
            <div className="Button_row_3 flex flex-1 justify-around">
              <Button onClick = {handlebuttonClick} color={"#505050"} a ={"4"}/> 
              <Button onClick = {handlebuttonClick} color={"#505050"} a ={"5"}/> 
              <Button onClick = {handlebuttonClick} color={"#505050"} a ={"6"}/> 
              <Button onClick = {handlebuttonClick} color={"#FF9500"} a ={"-"} />
            </div>
            
            <div className="Button_row_4 flex flex-1 justify-around">
              <Button onClick = {handlebuttonClick} color={"#505050"} a ={"1"}/> 
              <Button onClick = {handlebuttonClick} color={"#505050"} a ={"2"}/> 
              <Button onClick = {handlebuttonClick} color={"#505050"} a ={"3"}/> 
              <Button onClick = {handlebuttonClick} color={"#FF9500"} a ={"+"} />
            </div>
            
            <div className="Button_row_5 flex flex-1 justify-around mb-2">
              <Button onClick = {handlebuttonClick} color={"#505050"} a ={"C"}/> 
              <Button onClick = {handlebuttonClick} color={"#505050"} a ={"0"}/> 
              <Button onClick = {handlebuttonClick} color={"#505050"} a ={"."}/> 
              <Button onClick = {handlebuttonClick} color={"#FF9500"} a ={"="} />
            </div>
          
          </div>
        </div>
      </div>
  )
}

export default Calculator