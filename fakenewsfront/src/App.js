import { BrowserRouter, Routes, Route } from "react-router-dom";

import RegisterUser from "./Components/LoginComponent/RegisterUser";
import LoginPage from "./Components/LoginComponent/LoginPage";
import Dashboard from "./Components/LoginComponent/Dashboard";
import Chatbot from "./Components/LoginComponent/Chatbot";
import Upload from "./Components/LoginComponent/Upload";
import Analyze from "./Components/LoginComponent/Analyze";

import './App.css';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        
        <Route path="/Register" element={<RegisterUser/>}/>
        <Route path='/' element={<LoginPage/>}/>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/Chatbot" element={<Chatbot />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/analyze" element={<Analyze />} />


        </Routes>
     </BrowserRouter>

    </div>
  );
}

export default App;