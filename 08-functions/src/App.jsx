import React from 'react'

const App = () => {
  function pageScrolling(elem){
    if(elem > 0){
      console.log("Increasing....")
    }
    else{
      console.log("Decreasing....")
    }
  }
  return (
    <div onWheel={(elem) => {
    
      pageScrolling(elem.deltaY)
    }}>
     <div className="page1">Page1</div>
     <div className="page2">Page2</div>
     <div className="page3">Page3</div>
    </div>
  )
}

export default App
