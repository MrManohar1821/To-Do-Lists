import React, { useEffect, useRef } from 'react';

const Component = (obj) => {
    console.log(obj.setStatus)
    const taskRef = useRef();
    useEffect(() => {
    if (obj.setStatus) {
      taskRef.current.style.textDecoration = 'line-through'; 
    } 
    else 
    {
      taskRef.current.style.textDecoration = 'none'; 
    }
    // (obj.setStatus)?obj.taskNames='line-through':obj.taskNames=""
  }, [obj.setStatus]);
    
    return (
        <>

            <div className='w-[90%] h-[10%]  bg-cyan-700 rounded-2xl flex gap-[2%] transition-transform duration-400 hover:scale-102 hover:shadow-lg/15 ' >
                <div  className='w-[10%] h-full flex justify-center items-center'>
                    <input 
                        id={obj.indexes} 
                        checked={obj.setStatus} 
                        type="checkbox" className='h-[50%] w-[50%] hover:cursor-pointer' 
                        onChange=
                        {   
                            (eve)=>
                            {
                                obj.OnChangeHandel(eve.target.id)
                            }
                        }
                    />
                </div>
                <div  className='w-[80%] flex justify-center items-center text-2xl  text-white italic font-[500]'>
                    <p className='hover:cursor-pointer'ref={taskRef} onDoubleClick={((elee)=>{
                            obj.visfun()
                            obj.getInpFun(elee.target.innerText)}
                        )}>
                        {obj.taskNames}
                    </p>
                </div>
                <div className='w-[20%] flex justify-center items-center-safe text-red-600 font-[500] text-2xl text-shadow-2xs text-shadow-black '><span className='hover:cursor-pointer' id={obj.indexes} 
                    onClick={(ev)=>{
                        obj.dltHandel(ev.target.id)
                        
                    }}
                >X</span></div>

            </div>

        </>
    )
}

export default Component
