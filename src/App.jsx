// import React from 'react'

// const App = () => {
//     const user = 'Sandip'
//     const age = 23
//   return (
//     <div>
//         <h1>Username is {user}, {age}</h1>
//         <button>Change User</button>

//     </div>
//   )
// }

// export default App


// import React from 'react'

// const App = () => {
//   return (
//     <div>
//       <h1 className='text-2xl bg-red-500'>Hello, React!</h1>
//     </div>
//   )
// }

// export default App




//Two Way Binding in React


// import React, { useState } from 'react'

// const App = () => {

//   const [username, setUsername] = useState('')

//   const submitHandler = (e)=>{
//     e.preventDefault()
//     console.log(username)
//     setUsername('')
//   }

//   return (
//     <div>
//       <form onSubmit={(e)=>{
//         submitHandler(e)
//       }}>
//         <input
//         value={username}
//         onChange={(e)=>{
//           setUsername(e.target.value)
//         }}
//         className='px-4 rounded py-3 text-xl m-5'
//         type="text"
//         placeholder='Enter your name'
//         />

//         <button className='px-4 text-white py-3 m-5 text-xl font-semibold bg-emerald-600 rounded'>Submit</button>

//       </form>
//     </div>
//   )
// }

// export default App




import React from 'react'

const App = () => {
  return (
    <nav className= 'bg-gray-800 flex items-center py-5 px-10 justify-between'>
      <h2 className= 'text-2xl text-white'> Sandip </h2>
      <div className= 'flex gap-10 items-center'>
        <h4 className= 'text-xl text-white'>Contact</h4>
        <h4 className= 'text-xl text-white'>Services</h4>
        <h4 className= 'text-xl text-white'>About</h4>
        <h4 className= 'text-xl text-white'>Your Account</h4>
      </div>
    </nav>
  )
}

export default App




import { useState } from 'react'
import './App.css'

const App = () => {
  const [count, setCount] = useState(0)

  return (
    <div className="app-container">
      <h1>Welcome to React</h1>
      <p>Edit <code>src/App.jsx</code> and save to see your changes.</p>

      <div className="card">
        <button onClick={() => setCount(count + 1)}>
          Count is {count}
        </button>
      </div>
    </div>
  )
}

export default App




const myElement = React.createElement('h1', {}, 'I do not use JSX!');

createRoot(document.getElementById('root')).render(
  myElement
);


import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <a href="/">MyBrand</a>
      </div>

      {/* Navigation Links */}
      <ul className={`nav-links ${isOpen ? 'open' : ''}`}>
        <li><a href="#home" onClick={() => setIsOpen(false)}>Home</a></li>
        <li><a href="#about" onClick={() => setIsOpen(false)}>About</a></li>
        <li><a href="#services" onClick={() => setIsOpen(false)}>Services</a></li>
        <li><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
      </ul>

      {/* Hamburger Toggle Button for Mobile */}
      <button 
        className="nav-toggle" 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
      >
        {isOpen ? '✕' : '☰'}
      </button>
    </nav>
  );
};

export default Navbar;










