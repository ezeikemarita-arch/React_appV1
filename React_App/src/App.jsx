import Home from './Pages/Home.jsx'
import CVBuilderPage from './Pages/cvBuilder.jsx';
import CoverLetterPage from './Pages/CoverLetter.jsx';
import Templates from './Pages/Templates.jsx';
import Login from './Pages/Login.jsx';
import SignUp from './Pages/SignUp.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import ForgotPassword from './ForgotPassword.jsx';
import ResetPassword from './ResetPassword.jsx';
import { BrowserRouter, Routes, Route} from 'react-router-dom';

//Router defines the destination and decides what page to display 
// i.e it decides what particular page to display when a user vists a page or a link

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}/>

          <Route 
          path="/cv-builder" 
          element={
            <ProtectedRoute>
              <CVBuilderPage/>
            </ProtectedRoute>  
          }/>

          <Route 
          path="/cover-letter-builder" 
          element={
            <ProtectedRoute>
              <CoverLetterPage/>
            </ProtectedRoute>
          }/>

          <Route path="/forgot-password" element={<ForgotPassword/>}/>
          <Route path="/reset-password" element={<ResetPassword/>}/> 

          
          <Route path="/templates" element={<Templates/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/signup" element={<SignUp/>}/> 
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;
  
