import React, { useState, useRef } from 'react'
import Componenet from './Component.jsx'
import { useEffect } from 'react'

function ToDoList() {

  //Update handel code
  const [getVis, setVis] = useState(false)
  const getUpdateTxt = useRef()
  const [temp,setTemp] = useState()
  function showVis() {
    setVis(true)
  }
  function hideVis() {
    setVis(false)
  }
  function getInpTxt(inTxt) {
    // alert(inTxt)
    
    try{
      setTemp(temp = inTxt)
    }catch{}

    
    // console.log(inTxt)
  }
  // useEffect(()=>{
    
  //   getUpdateTxt.current.value = temp
  // },[temp]
    
  // )
  console.log(temp)
  //Passing default values
  const [getTasks, setTasks] = useState(
    [
      {
        taskName: 'Reading',
        status: false,
      },
      {
        taskName: 'Writing',
        status: true,
      },
    ]
  )

  // getting input value from input feild
  const getInput = useRef()
  // creating an object with user eneterd value 
  function GetTasksFun() {

    setTasks
      (

        [...getTasks,
        {
          taskName: getInput.current.value,
          status: false,
        }
        ]

      )

  }

  // Handel the check box
  function OnChangeHandler(ind) {
    // console.log(ind)

    setTasks(li => (
      li.map((ele, index) => {
        if (ind == index) {
          return { ...ele, status: !ele.status }
        }
        else {
          return ele
        }
      })

    ))

  }

  //Handel delete operation
  function deleteHandler(ri) {
    setTasks(cards => cards.filter((items, ind) => (ind != ri)))
  }

  return (
    <>
      <div id='body' className='h-screen flex justify-center items-center bg-cyan-900'>
        <div id='form' className='w-[60%] h-[90%] bg-cyan-800 rounded-3xl'>
          <div id='upperBody' className='w-full h-[30%] flex flex-col items-center justify-center'>

            <div className='w-full h-[30%] flex justify-center items-center  '>
              <div className='bg-cyan-700 rounded-1xl w-[80%] h-[70%] flex justify-center items-center text-3xl font-bold italic text-white'>To - Do List</div>
            </div>

            {/* Input box visible/invisible*/}
            {
              !getVis && <div id='input-btn' className='w-[100%] h-[40%]  flex border-b-3 border-white'>
                <div className='w-[80%] h-full flex justify-center items-center'>
                  <input ref={getInput} placeholder='Enter the task' type="text" className='w-[90%] h-[60%] text-2xl text-white text-center bg-cyan-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-900' />
                </div>
                <div className='w-[20%] h-full flex justify-center items-center'>
                  <button className='hover:bg-amber-600 w-[50%] h-[60%] rounded-2xl text-3xl shadow-md/30 font-bold text-white hover:cursor-pointer' onClick={GetTasksFun} >+</button>
                </div>
              </div>
            }

            {/* Update Box div visible/invisible*/}
            {
              getVis && <div id='input-btn' className='w-[100%] h-[40%]  flex border-b-3 border-white'>
                <div className='w-[80%] h-full flex justify-center items-center'>
                  <input ref={getUpdateTxt} placeholder='Update the task' type="text" className='w-[90%] h-[60%] text-2xl text-white text-center bg-cyan-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-900' />
                </div>
                <div className='w-[20%] h-full flex justify-center items-center gap-[10%]'>
                  <button className='hover:bg-amber-600 w-[40%] h-[60%] rounded-2xl text-1xl shadow-md/30 font-bold text-white hover:cursor-pointer' onClick={GetTasksFun} >Save</button>
                  <button className='hover:bg-amber-600 w-[40%] h-[60%] rounded-2xl text-2xl shadow-md/30 font-bold text-red-600 text-shadow-2xs text-shadow-black hover:cursor-pointer ' onClick={hideVis} >X</button>
                </div>
              </div>
            }


          </div>
          {/* Maping cards(objects) to lower body */}
          <div id='lowerBody' className='w-full h-[70%] flex flex-col items-center gap-[3%]' >

            {
              getTasks.map((tasks, index) => {
                return <Componenet taskNames={tasks.taskName} indexes={index} setStatus={tasks.status} OnChangeHandel={OnChangeHandler} dltHandel={deleteHandler} visfun={showVis} getInpFun={getInpTxt} />
              })
            }

          </div>

        </div>
      </div>

    </>
  )
}

export default ToDoList
