import React, { useEffect, useState } from 'react'
import './Quizz.css'
import confetti from 'canvas-confetti';

import axios from 'axios'

// import {data} from '../assets/data'

// https://opentdb.com/api.php?amount=10&category=17&difficulty=hard#

const Quizz = () => {

    const [index, setIndex] = useState(0)
    const [lock, setLock] = useState(false)
    const [isCorrectAnswer, setIsCorrectAnswer] = useState(null)
    const [data, setData] = useState(null);
    const [formattedData, setFormattedData] = useState([]);
    const [selectedAnswer, setSelectedAnswer] = useState('')
    const [score, setScore] = useState(0)

    useEffect(() => {
        // axios.get('https://opentdb.com/api.php?amount=5&category=17&difficulty=easy#').then((response => setData(response.data.results)))
    }, []);

    // console.log(data)
    useEffect(() => {
        if(data?.length>0){
            getAnswers()
        }
    }, [data])
    let getAnswers = () => {
        const formatted = data?.map((item) => {
            const answers = [...item.incorrect_answers, item.correct_answer]
                .sort(() => Math.random() - 0.5); // shuffle

            return {
                question: item.question,
                correct_answer: item.correct_answer,
                answers,
            };
        });

        setFormattedData(formatted);
    }
    function handleNextClick() {
        if (lock) {
            setSelectedAnswer(null)
            if(index<=formattedData?.length){

                setIndex(index + 1)
            }
            setLock(false)
        }
    }
    function onAnswerClick(e, ans, cAnswer) {
        if (!lock) {
            setSelectedAnswer(ans)
            if (ans === cAnswer) {
                // setIsCorrectAnswer(true)
                // e.target.classList.add('correct')
                setLock(true)
                setScore(score + 1)
            }
            else {
                // setIsCorrectAnswer(false)
                // e.target.classList.add('wrong')
                setLock(true)

            }
        }
        console.log(isCorrectAnswer)
    }
    useEffect(() => {
  if (formattedData?.length && index === formattedData?.length) {
    // Trigger confetti celebration 🎉
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }
}, [index, formattedData?.length]);

    return (
       <div className="quizz">
         <div className="container">
            <h1>Quizz App</h1>
            <hr />

            {formattedData ? <div>
                <ul>{formattedData[index]?.question}</ul>
                {
                    formattedData[index]?.answers.map((ans, i) => (
                        <li
                            key={i}
                            className={
                                selectedAnswer
                                    ? ans === formattedData[index].correct_answer
                                        ? 'correct'
                                        : ans === selectedAnswer
                                            ? 'wrong'
                                            : ''
                                    : ''
                            }
                            onClick={(e) => onAnswerClick(e, ans, formattedData[index].correct_answer)}
                        >
                            {ans}
                        </li>

                        // <li key={i} className={selectedAnswer && selectedAnswer === formattedData[index].correct_answer ? 'correct' :'wrong'} onClick={(e=>onAnswerClick(e,ans,formattedData[index].correct_answer))}>{ans}</li>
                    ))
                }
            </div> : <p>Loading ...</p>
            }
            {
                formattedData?.length !== index ?
           <div>
             <button onClick={handleNextClick}>Next</button>
            <div className="index"> {index + 1} out of {formattedData?.length} </div>
           </div> :
           <div className="completion">
    <h2>🎉 Congratulations! You scored {score} / {formattedData.length}</h2>
    <button onClick={() => window.location.reload()}>Play Again</button>
  </div>
            }
        </div>
       </div>
        )
}

export default Quizz