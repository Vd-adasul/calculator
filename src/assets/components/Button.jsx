import React from 'react'

const Button = (props) => {
  return (
    <div className='flex -1 p-1'>
        <button
          onClick={() => props.onClick(props.a)}
          style={{ backgroundColor: props.color }}
          className="w-16 h-16 rounded-full text-white font-bold hover:opacity-80"
        >
          {props.a}
        </button>

    </div>
  )
}

export default Button