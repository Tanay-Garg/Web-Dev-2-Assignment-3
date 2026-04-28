import { useState } from 'react';
import './style.css';

function Header(){
  return <header className='header'><h1>Student Performance Hub</h1><p>For the student, By the student</p></header>
}

function AddStudentForm({addStudent}){
  const [name,setName]=useState('');
  const [score,setScore]=useState('');

  function handleSubmit(e){
    e.preventDefault();
    if(!name || score==='') return;
    addStudent(name, Number(score));
    setName('');
    setScore('');
  }

  return (
    <form className='form' onSubmit={handleSubmit}>
      <input placeholder='Student Name' value={name} onChange={e=>setName(e.target.value)} />
      <input type='number' placeholder='Score' value={score} onChange={e=>setScore(e.target.value)} />
      <button>Add</button>
    </form>
  )
}

function StudentRow({student,updateScore}){
  const [val,setVal]=useState(student.score);
  const pass = student.score >= 40;

  return (
    <tr>
      <td>{student.name}</td>
      <td>{student.score}</td>
      <td><span className={pass ? 'pass':'fail'}>{pass ? 'Pass':'Fail'}</span></td>
      <td>
        <input type='number' value={val} onChange={e=>setVal(e.target.value)} className='mini'/>
        <button className='save' onClick={()=>updateScore(student.id, Number(val))}>Save</button>
      </td>
    </tr>
  )
}

function StudentTable({students,updateScore}){
  return (
    <table>
      <thead>
        <tr><th>Name</th><th>Score</th><th>Status</th><th>Update</th></tr>
      </thead>
      <tbody>
        {students.map(s=><StudentRow key={s.id} student={s} updateScore={updateScore}/>)}
      </tbody>
    </table>
  )
}

export default function App(){
  const [students,setStudents]=useState([
    {id:1,name:'Ahan',score:78},
    {id:2,name:'Payal',score:45},
    {id:3,name:'Aujla',score:90},
    {id:4,name:'Neha',score:32},
  ]);

  function addStudent(name,score){
    setStudents([...students,{id:Date.now(),name,score}]);
  }

  function updateScore(id,newScore){
    setStudents(students.map(s=>s.id===id ? {...s,score:newScore}:s));
  }

  const avg = Math.round(students.reduce((a,b)=>a+b.score,0)/students.length);
  const passCount = students.filter(s=>s.score>=40).length;

  return (
    <div className='app'>
      <Header/>
      <div className='stats'>
        <div><h3>{students.length}</h3><p>Total</p></div>
        <div><h3>{passCount}</h3><p>Passed</p></div>
        <div><h3>{avg}</h3><p>Average</p></div>
      </div>
      <AddStudentForm addStudent={addStudent}/>
      <StudentTable students={students} updateScore={updateScore}/>
    </div>
  )
}
