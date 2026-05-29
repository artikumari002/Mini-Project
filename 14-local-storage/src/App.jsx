import React from 'react'

const App = () => {
  // const user = {
  //   user: 'Madhav',
  //   age: 22,
  //   city: 'Vrindavan'
  // }
  // console.log(user)
  // localStorage.setItem('user',JSON.stringify(user))
  const user = JSON.parse(localStorage.getItem('user'))
  console.log(user)
  return (
    <div>
      App
    </div>
  )
}

export default App
