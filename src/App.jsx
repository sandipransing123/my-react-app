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
      </form>
    </div>
  )
}

export default App
