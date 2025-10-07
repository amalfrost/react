import React, { useEffect, useState } from 'react'
import './Quizz.css'
import Axios  from 'Axios'

// import {data} from '../assets/data'

// https://opentdb.com/api.php?amount=10&category=17&difficulty=hard#

const Quizz = () => {

    const [index , setIndex] = useState(0)
    const [questions , setQuestions] = useState([index])
    const [lock, setLock] = useState(false)
     const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await Axios.get(
        "https://opentdb.com/api.php?amount=10&category=17&difficulty=hard"
      );
      const datares = response.data.results;
      console.log("Data from API:", datares); // ✅ has data
      setData(datares);
    };

    fetchData();
  }, []);

  useEffect(() => {
    console.log("Updated state data:", data); // ✅ shows data after state updates
  }, []);


    function onAnswerClick(e,ans){
       if(!lock){
         if(questions.ans === ans){
            e.target.classList.add('correct')
            setLock(true)
        }
        else{
            e.target.classList.add('wrong')
            setLock(true)

        }
       }
        console.log(e.target)
    }
  return (
<div className="container">
    <h1>Quizz App</h1>
    <hr/>
    {/* <h2>{index+1} {questions.question} </h2> */}
    {data.map(items=>{
        <p>{items.question}</p>
    })}
    <ul>
        <li onClick={(e=>onAnswerClick(e,1))} >{questions.option1}</li>
        <li onClick={(e=>onAnswerClick(e,2))} >{questions.option2}</li>
        <li onClick={(e=>onAnswerClick(e,3))} >{questions.option3}</li>
        <li onClick={(e=>onAnswerClick(e,4))} >{questions.option4}</li>
    </ul>
    <button>Next</button>
    <div className="index">1 out of 10 </div>
</div>  )
}

export default Quizz