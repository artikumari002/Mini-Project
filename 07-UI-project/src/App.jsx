import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'


const App = () => {
  const users = [
    {
      img:'https://i.pinimg.com/originals/8d/c8/05/8dc805919039c9babb2f4e3c8f7629cd.jpg', 
      intro:'', 
      tag:'Satisfied',
      color: 'royalblue'
    },
    {
      img:'https://img.freepik.com/premium-photo/creative-professional-with-teal-hair-working-her-laptop-blend-style-professionalism_139623-4175.jpg?w=996', 
      intro:'', 
      tag:'Underserved',
      color: 'darkgray'
    },
    {
      img:'https://img.freepik.com/premium-photo/photo-professional-businessman_1013366-5688.jpg', 
      intro:'', 
      tag:'Underbanked',
      color:'purple'
    },
    {
      img:'https://tse3.mm.bing.net/th/id/OIP.-GWpbAx22QI6-Y5dx-g4tQHaEJ?r=0&w=626&h=351&rs=1&pid=ImgDetMain&o=7&rm=3', 
      intro:'', 
      tag:'Entrepreneur',
      color:'black'
    }
  ]
  return (
    <div>
      <Section1 users={users}/>
    </div>
  )
}

export default App
