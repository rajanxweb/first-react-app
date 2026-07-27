import Navbar from './components/Navbar'
import Card from './components/Card'

function App() {


  return (
    <>
    <Navbar />
    <div className="card">
      <Card title="card 1 title" description="card 1 description"/>
      <Card title="card 2 title" description="card 2 description"/>
      <Card title="card 3 title" description="card 3 description"/>
      <Card title="card 4 title" description="card 4 description"/>

    </div>
    
    </>
  );
}

export default App
