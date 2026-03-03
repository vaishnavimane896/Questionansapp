import React, { useState } from 'react'

const MyAccordian = ({question,answer}) => {
const [show,setshow] = useState(false);

  return (
    <>
    <div className='main_div'>
        <p onClick={() =>setshow(!show)}>{ show? "➖" :"➕"}</p>
        <h3>{question}</h3>
    </div>
    {
        show &&  <p className='answer'>{answer}</p>
    }
    
    </>
  )
}

export default MyAccordian


