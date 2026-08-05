import Navbar from './components/Navbar'
import Card from './components/Card'
import { useState, useEffect, useRef } from 'react';

function App() {
  const [count, setCount] =useState(0);
  //const [first, setFirst] = useState(0);
  const a = useRef(0);
  const ref = useRef();

  useEffect(()=>{
    a.current = a.current + 1;
    console.log(`the updated value of a is ${a.current}`);
  })
  // useEffect(()=>{
  //   alert("hey, welcome to my page !");
  // }, []);

  // useEffect(()=>{
  //   alert("count was updated");
  // }, [count]);

  return (
    <>
    <Navbar />
    <div className="card">
      <Card title="card 1 title" description="card 1 description"/>
      <Card title="card 2 title" description="card 2 description"/>
      <Card title="card 3 title" description="card 3 description"/>
      <Card title="card 4 title" description="card 4 description"/>
      <p>this is some paragrah having count {count}</p>
      <button ref = {ref} onClick={()=>{
        setCount(count+1);
      }}>update count</button>

    </div>
    
    </>
  );
}

export default App
