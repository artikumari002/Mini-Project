import React, { useEffect, useState } from 'react'

const App = () => {
  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  function aChange() {
    console.log("Changing value of A")
  }
  function bChange() {
    console.log("Changing value of B")
  }

  useEffect(function () {
    console.log("use effect is running...")
  }, [])

  return (
    <div>
      <h1>Value of A is:  {a}</h1>
      <h1>Value of B is:  {b}</h1>
      <button onClick={() => {
        setA(a + 1)
      }}
      >Increasing</button>
      <button onClick={() => {
        setB(b - 1)
      }}
      >Decreasing</button>
    </div>
  )
}

export default App
