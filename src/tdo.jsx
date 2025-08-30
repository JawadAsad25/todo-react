// import React, { useState } from 'react'
// import './Tdo.css'
//  function Tdo() {
//   const [data, setwdata] =useState();
//   const [arr, setarry] = useState([])

//   const getinput =(e)=>{
//     setwdata(e.target.value)
//   }

//   const adddata =()=>{
    
//     console.log(data)
//     let store =[...arr,data]
// setarry(store)
// setwdata('')
//   }


//  const  deletItem =(i)=>{
//   console.log(i)
//   let filtrd = arr.filter((cert,id)=>{
//     return id != i
//   })
//   setarry(filtrd)
//  }
//   return (
//     <div>
//       <h1>To do</h1>
  
// <input type="text" value={data} onChange={getinput} />
// <button onClick={adddata}>add</button>
// <div>
//   {arr.map((data,index)=>{
//     return (<>
//     <ul><li>{data } <span onClick={()=> deletItem(index)} > delete</span></li></ul>
//     </>)
//   })}
// </div>
//     </div>
    
//   )
// }
// export default Tdo
import React, { useState } from 'react'
import './Tdo.css' // <-- YAHAN CSS IMPORT HOGI

function Tdo() {
  const [data, setwdata] = useState('')
  const [arr, setarry] = useState([])

  const getinput = (e) => setwdata(e.target.value)

  const adddata = () => {
    if (data.trim() === '') return
    setarry([...arr, data])
    setwdata('')
  }

  const deletItem = (i) => {
    const filtrd = arr.filter((_, index) => index !== i)
    setarry(filtrd)
  }

  return (
    <div className="todo">
      <div className="card">
        <h1 className="title">To-Do</h1>

        <div className="input-group">
          <input
            type="text"
            value={data}
            onChange={getinput}
            placeholder="Add a task…"
            className="input"
          />
          <button onClick={adddata} className="btn">Add</button>
        </div>

        <ul className="list">
          {arr.map((item, index) => (
            <li className="list-item" key={index}>
              <span className="text">{item}</span>
              <button className="delete" onClick={() => deletItem(index)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Tdo