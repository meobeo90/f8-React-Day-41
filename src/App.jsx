import './App.css'
import {BrowserRouter as Router, Routes, Route} from "react-router";
import Home from './pages/Home';


function App() {
  return (
    <Router basename='/f8-React-Day-41'>

      <Routes>
        <Route index element={<Home/>}/>
       
      </Routes>
    </Router>
  )
}

export default App;
