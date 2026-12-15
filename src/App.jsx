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


import React from 'react'

const App = () => {


  const submitHandler = (e) =>{
    e.preventDefault()

    console.log("Submitted")
  }

  return (
    <div>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}> 
      <input className='px-4 rounded py-3 text-xl type="text"></input>
      <button className='px-4 text-white py-3 m-5></button>
    </div>

  )
}

export default App


const myElement = React.createElement('h1', {}, 'I do not use JSX!');

createRoot(document.getElementById('root')).render(
  myElement
);
