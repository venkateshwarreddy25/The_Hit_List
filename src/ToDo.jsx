// import React, { useState } from 'react'

// const ToDo = () => {
//    const [Tasks,SetTasks]= useState(['Make A To Do List','Add Many Objects'])
//    const [newTasks,SetnewTasks]=useState('')
//    const [Completed, SetCompleted] = useState([])

//    const HandleChangeInput=(e)=>{
//     SetnewTasks(e.target.value)
//    }
//    const Addtasks=()=>{
//       if(newTasks.trim()!==''){
//         SetTasks(T=>([...T,newTasks]))
//         SetnewTasks('')
//       }
//    }
//    const remove=(item)=>{
//     const updatetasks=Tasks.filter((d)=>(
//       d!==item
//     ))  
//     SetTasks(updatetasks)
//    }

//   //  const Complete=(item)=>{
//   //     const CTask=Tasks.filter(task=>task==item)
//   //     SetTasks(CTask)
//   //  }
//   const Complete=(item)=>{
//     SetCompleted(prev=>[...prev,item])
//     SetTasks(prev=>prev.filter(task=>task!==item))
//   }
//   const removeCompleted = (item) => {
//   const updatedCompleted = Completed.filter(c => c !== item);
//   SetCompleted(updatedCompleted);
// }


//   return (
//     <div>
//       {Tasks.length ===0 && 'Add Any items'}
//       <br />
//       <br />
//       <br />

//       { Tasks.map((item,index)=>(
//         <ul key={index}>
//             <li>
//                 {index}{item} 
//                 <button onClick={()=>remove(item)}>Remove</button>
//                 {/* <button onClick={()=>Complete(item)}>completed</button> */}
//                 <button onClick={() => Complete(item)}>Completed</button>

//             </li>
//         </ul>
//       ))}
      
//       <label htmlFor="text">Enter A Name :</label>
//       <input type="text" name="" id="text" value={newTasks}  onChange={HandleChangeInput}/>
//       <button onClick={Addtasks}> Add</button>
//       <div>
//         {/* {Completed.length===0 && 'Complete Any tasks'} */}
//         {Completed.length===0 ? 'Complete any Tasks ' :'Completed tasks'}
//           {Completed.map((c,index)=>(
//             <div key={index}>{c} <button onClick={()=>removeCompleted(c)}>Remove</button></div>
//           ))}
//           {/* <button onClick={()=>removeCompleted(c)}>Remove</button> */}
//       </div>
//     </div>
//   ) 
// }

// export default ToDo


import React, { useState } from 'react';
import './App.css';

const ToDo = () => {
   const [Tasks, SetTasks] = useState([]);
   const [newTasks, SetnewTasks] = useState('');
   const [Completed, SetCompleted] = useState([]);

   const HandleChangeInput = (e) => {
    SetnewTasks(e.target.value);
   }

   const Addtasks = () => {
      if(newTasks.trim() !== ''){
        SetTasks(T => ([...T, newTasks]));
        SetnewTasks('');
      }
   }

   const remove = (item) => {
      const updatetasks = Tasks.filter((d) => d !== item);  
      SetTasks(updatetasks);
   }

   const Complete = (item) => {
      SetCompleted(prev => [...prev, item]);
      SetTasks(prev => prev.filter(task => task !== item));
   }

   const removeCompleted = (item) => {
      const updatedCompleted = Completed.filter(c => c !== item);
      SetCompleted(updatedCompleted);
   }

   return (
    <div className="todo-container">
    <h1 >Today’s Game Plan</h1>
      {Tasks.length === 0 && <div className="empty-message">Add Something to Do</div>}
      <div className="tasks-list">
        {Tasks.map((item, index) => (
          <ul key={index} className="task-item animate-fade">
            <li>
              <span className="task-text"> {item}</span>
              <button className="btn remove-btn" onClick={() => remove(item)}>Remove</button>
              <button className="btn complete-btn" onClick={() => Complete(item)}>Completed</button>
            </li>
          </ul>
        ))}
      </div>

      <div className="input-section">
        <label htmlFor="text">Name your task :</label>
        <input 
          type="text" 
          id="text" 
          value={newTasks}  
          onChange={HandleChangeInput} 
          className="task-input"
        />
        <button className="btn add-btn" onClick={Addtasks}>+</button>
      </div>

      <div className="completed-section">
        {Completed.length === 0 ? 'Complete any Tasks' : 'Completed tasks'}
        {Completed.map((c, index) => (
          <div key={index} className="completed-item animate-fade">
            {c} 
            <button className="btn remove-btn" onClick={() => removeCompleted(c)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
   ); 
}

export default ToDo;
