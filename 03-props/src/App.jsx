import React from 'react'
import Card from './components/Card'
const App = () => {
  return (
    <div className='parent'>
      <Card user="Madhav" age={24} img="https://th.bing.com/th/id/OIP.VmPJbUeVRyAiwBfNTwh5QAHaNR?w=186&h=334&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"/>
      <Card user="Aaru" age={22} img="https://th.bing.com/th/id/OIP.oOutqk0UeAklS-TYXw30agHaE8?w=249&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"/>
    </div>
  )
}

export default App
