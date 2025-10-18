import React from 'react'

const Display = (props) => {
  return (
    <>
        <div  className="Display flex flex-1 justify-end items-end text-3xl text-amber-50 pr-6 pb-3"><h1>{props.display}</h1></div>
    </>
  )
}

export default Display