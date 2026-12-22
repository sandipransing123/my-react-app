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
    <nav className='bg-gray-800 text-white px-4 py-3 flex justify-between items-center'>

    </nav>
  )
}

export default App



function Football() {
  const shoot = () => {
    alert("Great Shot!");
  }

  return (
    <button onClick={shoot}>Take the shot!</button>
  );
}

createRoot(document.getElementById('root')).render(
  <Football />
);








