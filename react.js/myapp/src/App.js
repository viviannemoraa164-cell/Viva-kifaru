import logo from './logo.svg';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Firstcomponent from './components/Firstcomponent';
import Taskcomponent from './components/Taskcomponent';
import Recapday1 from './components/Recapday1';
import Productscomponents from './components/Productscomponent';
import Secondcomponent from './components/Secondcomponent';
import Thirdcomponent from './components/Thirdcomponent';
import Fourthcomponent from './components/Fourthcomponent';
import Fifthcomponent from './components/Fifthcomponent';

function App() {
  return (
    <BrowserRouter>

      <div className="App">
      <header className="App-header">
       <h1>Introduction to reactJs</h1>
        
       
      </header>
      {/* nav link goes here  */}
      <nav>
        <Link to="/first">First component</Link>
        <Link to="/second"> Second component</Link>
        <Link to="/third">Third component</Link>
        <Link to="/recap">Recap component</Link>
        <Link to="/task">Task component</Link>
        <Link to="/products">Products component</Link>
        <Link to="/fourth">Fourth component</Link>
        <Link to="/fifth">Fifth component</Link>
      </nav>
     <Routes>
      <Route path='/first' element={<Firstcomponent/>} />
      <Route path='/second' element={<Secondcomponent/>} />
      <Route path='/third' element={<Thirdcomponent/>} />
      <Route path='/recap' element ={<Recapday1/>} />
      <Route path='/task' element={<Taskcomponent/>} />
      <Route path='/products' element={<Productscomponents/>} />
      <Route path='/fourth' element={<Fourthcomponent/>} />
      <Route path='/fifth' element={<Fifthcomponent/>} />
     </Routes>
      
    </div>
    </BrowserRouter>
  );
}

export default App;
