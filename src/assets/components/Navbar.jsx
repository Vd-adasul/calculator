import React from 'react'

const Navbar = () => {
  return (
    <div>
        <nav className="flex flex-row justify-between items-center bg-gray-800 p-4">
            <h1 className="px-5 text-white text-4xl font-bold">Calculator</h1>
            <div className="flex">
                <a href="#" className="text-gray-300 hover:text-white px-3 text-xl ">Home</a>
                <a href="#" className="text-gray-300 hover:text-white px-3 text-xl">About</a>
            </div>
        </nav>
    </div>
  )
}

export default Navbar