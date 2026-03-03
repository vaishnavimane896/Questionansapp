import React, { useState } from 'react'
import {question} from "./api";
import MyAccordian from './MyAccordian';
import "./Accodian.css";

const Accdion = () =>{
    const [data,setData]= useState(question);
  return (
  <>
  <section  className='main_div'>
    <h1>react interview questions</h1>
  {
    data.map((curElem) =>{
        const {id} = curElem;
        return <MyAccordian  key = {id} {...curElem} />

    })
  }
  </section>
  </>
  )
}

export default Accdion