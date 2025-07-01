import { BrowserRouter,Routes,Route } from 'react-router-dom'
import './App.css'
import Home_page from './Pages/Home_page'


function App() {

  return (
  
  
    <Routes>

            <Route path='/' element={<Home_page/>} />
    </Routes> 
    
    
  )
}

export default App
