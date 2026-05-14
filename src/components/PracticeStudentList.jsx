 
// import {useEffect,useState } from "react"; 

 
 

// function PracticeStudentList(){
//   const [seconds, setSeconds] = useState(0)

//   useEffect(() => {
//    console.log('seconds is: ', seconds );
//     if (seconds >= 10) return;

//   const timer = setTimeout(() => {
//     setSeconds(prev => prev + 1);
//   }, 1000)


//   return () => clearTimeout(timer);
// }, [seconds]);


// return <p> Session time: {seconds} seconds</p>;

// }
// export default PracticeStudentList;



import { useState, useEffect } from "react";

function PracticeStudentList() {
  const [seconds, setSeconds] = useState(0);

//   useEffect(() => {
//     console.log("seconds is:", seconds);

//  if (seconds >= 10){ 
 
//     const reset = setTimeout(() => setSeconds(0), 3000)
//     return () => clearTimeout(reset)
//   }
//     const timer = setTimeout(() => {
//       setSeconds(prev => prev + 1);
//     }, 1000);

//     return () => clearTimeout(timer);
//   }, [seconds]);

  return (

     <div>
      <p> Session time: {seconds} seconds</p>
       
    </div>
    // <div>
    //   <p> Session time: {seconds} seconds</p>
    //     {seconds >= 20 && ( 
    //       <button onClick={() => setSeconds(0)}>Restart</button>
    //     )}
    // </div>
  )
}

export default PracticeStudentList;