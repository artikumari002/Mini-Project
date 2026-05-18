import React from 'react'

const Card = (props) => {
    console.log(props.age)
  return (
    <div>
       <div className="card">
        <img src={props.img} alt="Madhav image" />
        <h1>{props.user} {props.age}</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum, eius.</p>
        <button>View Profile</button>
      </div>
    </div>
  )
}

export default Card
