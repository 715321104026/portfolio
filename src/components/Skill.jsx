import React from 'react'

function Skill() {
  const skills = ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEc9A_S6BPxCDRp5WjMFEfXrpCu1ya2OO-Lw&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUpVMv0C1OIS994pVTEu4duRd8eIfCsyX2dw&s",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Unofficial_JavaScript_logo_2.svg/250px-Unofficial_JavaScript_logo_2.svg.png",
  "https://i.pinimg.com/1200x/e3/68/6a/e3686af5908e06e5278158b626207d5f.jpg"]
  return (
    <div>
      <div>
        <h1 className='font-bold text-2xl text-center'>SKILLS</h1>
      </div>
      <div className='flex justify-center items-center gap-4 p-4 '>
        {skills.map((skill,index) =>{
          return  <div className='h-14' key={index}>
            <img className='h-full' src={skill} alt=""/>
          </div>
        })}
        
        </div>
    </div>
  )
}

export default Skill
   