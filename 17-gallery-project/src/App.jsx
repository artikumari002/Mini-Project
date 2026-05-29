import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Scale } from 'lucide-react'
const App = () => {

  const [data, setData] = useState([])

  const [index, setIndex] = useState(1)

  async function getData() {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=20`)
    // console.log(response.data)
    setData(response.data)
  }

  useEffect(function () {
    getData()
  }, [index])

  let printUserData = <h3 className='text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading...</h3>
  if (data.length > 0) {
    printUserData = data.map(function (elem, idx) {
      return <div key={idx}>
        <a href={elem.url} target='_blank'>
          <div className='h-44 w-65 overflow-hidden bg-white rounded-xl m-2'>
            <img className='h-full w-full object-cover' src={elem.download_url} alt="" />
          </div>
          <h2 className='m-4 font-bold text-lg'>{elem.author}</h2>

        </a>
      </div>
    })
  }

  return (
    <div className='bg-black text-white h-screen overflow-auto'>
      <div className='flex flex-wrap gap-6'>
        {printUserData}
      </div>
      <div className='flex justify-center items-center gap-4 mb-2'>

        <button
          className=' bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-6 py-2 font-semibold'
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1)
              setData([])
            }
          }}
        >
          Prev
        </button>
        <h4>Page {index}</h4>
        <button
          className=' bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-6 py-2 font-semibold'
          onClick={() => {
            setData([])
            setIndex(index + 1)
          }}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App
