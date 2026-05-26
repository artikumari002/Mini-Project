import { User } from 'lucide-react'
import React, { useState } from 'react'

const App = () => {
  // const [num, setNum] = useState([10, 20, 30])
  // const [num, setNum] = useState({user: "Madhav", age: 20})
  const [num, setNum] = useState(10)
  function btnClicked() {
    // const newNum = [...num]
    // newNum.push(40)
    // console.log(newNum)
    // setNum(newNum)
    // setNum(prev => ({...prev, age: 50}))

    // ------Called Batch Update--------
    setNum(prev => (prev+1))
    setNum(prev => (prev+1))
    setNum(prev => (prev+1))
    console.log(num)
  }
  return (
    <div>
      <h1>{num}</h1>
      {/* <h1>{num.user}, {num.age}</h1> */}
      {/* <h1>{num}</h1> */}
      <button onClick={btnClicked}>Click</button>
    </div>
  )
}

export default App
