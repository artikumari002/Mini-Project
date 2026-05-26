import React, { useState } from 'react'
import { X } from 'lucide-react';
const App = () => {

  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [task, setTask] = useState([])

  const submitHandler = (elem) => {
    elem.preventDefault()

    const copyTask = [...task]

    copyTask.push({
      title,
      detail
    })

    setTask(copyTask)
    console.log(task)
    setTitle('')
    setDetail('')
  }

  const deleteNote = (idx) => {
    const copyTask = [...task]
    copyTask.splice(idx, 1)
    setTask(copyTask)
  }

  return (
    <div className='min-h-screen lg:flex bg-black text-white'>

      {/* Left Side */}
      <form
        onSubmit={submitHandler}
        className='flex items-start lg:w-1/2 gap-4 flex-col p-10'
      >

        <h1 className='text-3xl font-bold'>
          Add Notes
        </h1>

        {/* Heading Input */}
        <input
          className='px-5 py-2 w-full font-medium border-2 rounded outline-none'
          type="text"
          placeholder='Enter Notes Heading'
          value={title}
          onChange={(elem) => {
            setTitle(elem.target.value)
          }}
        />

        {/* Details Input */}
        <textarea
          className='px-5 py-2 w-full font-medium h-32 border-2 rounded outline-none'
          placeholder='Write Details Here'
          value={detail}
          onChange={(elem) => {
            setDetail(elem.target.value)
          }}
        ></textarea>

        {/* Button */}
        <button
          className='active:scale-95 px-2 py-2 w-full h-12 font-medium bg-white text-black border-2 rounded outline-none'
        >
          Add Notes
        </button>

      </form>

      {/* Right Side */}
      <div className='lg:w-1/2 lg:border-l-2 p-10'>

        <h1 className='text-4xl font-bold'>
          Recent Notes
        </h1>

        <div className='flex flex-wrap items-start justify-start gap-6 mb-4 mt-2 h-full overflow-auto leading-snug'>

          {task.map(function (elem, idx) {
            return <div key={idx} className="flex justify-between flex-col items-start relative h-95 w-50 p-12 bg-cover bg-center bg-no-repeat overflow-hidden rounded-xl text-black p-4 bg-[url('https://clipart-library.com/new_gallery/25378_sticky-note-png.png')]">

              <div>
                <h3 className='leading-tight font-bold text-2xl mt-10'>{elem.title}</h3>

                <p className='my-4 -mx-8 text-xs leading-tight font-semibold text-gray-600'>{elem.detail}</p>
              </div>

              <button onClick={(idx) => {
                deleteNote(idx)
              }} className='w-full cursor-pointer active:scale-95 bg-red-500 text-white mb-10 py-1 text-xs rounded font-bold'>Delete</button>
            </div>
          })}

        </div>

      </div>

    </div>
  )
}

export default App