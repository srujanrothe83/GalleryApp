import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './Card'

const App = () => {

  const [userData, setUserData] = useState([])
  const [num, setNum] = useState(1)

  async function getdata() {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${num}&limit=12`)
    setUserData(response.data)
  }
  useEffect(() => {
    getdata()
  }, [num])
  
  let output = <h3 className='loading'>loading...</h3>
  if(userData.length>0){
    output = userData.map((elem,idx)=>{
      return <Card elem={elem} />
    })
  }

  return (
    <div className='main'>
      <div className="cont">
        {output}
      </div>
      <div className="btn-outer">
        <div className="btns">
        <button onClick={()=>{
          if(num>1){
            setNum(num - 1)
          }
        }}>
          Prev
          </button>
        <p>Page No. {num}</p>
        <button onClick={()=>{
          setNum(num+1)
        }}>
          Next
          </button>
      </div>
      </div>

    </div>
  )
}

export default App