import logo from './logo.svg';
import './App.css';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import TaxCalc from './components/taxcalculator';
import InterestCalc from './components/interest';
import Quiz from './components/quiz';
import Users from './components/users';
import SortUsers from './components/sortusers';
import Circle from './components/circle';
function App() {
  return (
    <div className="App">
      <header align="center" className='p-2 bg-primary'>
        <h1 className='text-white'>My React Basics</h1>
      </header>
      <article className='row  justify-content-center d-flex'>
         <TaxCalc/>
         <InterestCalc/>
         <Quiz/>
         <Users/>
         <SortUsers/>
         <Circle/>
      </article>
      <footer align="center" className='p-2 bg-primary text-white'>
        &copyrights reserved 2025
      </footer>
    </div>
  );
}

export default App;
