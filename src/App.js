import './App.css';
import Alert from './Components/Alert';
import Navbar from './Components/Navbar';
import TextFormFirst from './Components/TextFormFirst';
// import TextForm from './Components/TextForm';
import About from './Components/About';
import React, { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom';




function App() {
      const [mode, setMode] = useState('light'); //whether dark mode is enable or not
      const [alert, setAlert] = useState(null);

      const showAlert = (message, type)=>{
        setAlert({
          mssg: message,
          type: type
        })
        setTimeout(()=>{
          setAlert(null);
      }, 1500)
      };
      
      /*const removeBodyClasses = ()=>{
       document.body.classList.remove('bg-light')
       document.body.classList.remove('bg-dark')
       document.body.classList.remove('bg-primary')
       document.body.classList.remove('bg-danger')
       document.body.classList.remove('bg-success')
       document.body.classList.remove('bg-warning')
      } */

      const toggleMode = () => {
        // console.log(cls)
        // removeBodyClasses();
        // document.body.classList.add('bg-'+cls)
        if(mode === 'light'){
        setMode('dark');
        document.body.style.backgroundColor = '#07264bff';
        showAlert("Dark mode has been enabled", "success");
        document.title = 'MyApp - Dark mode';
        
        }
        else{
        setMode('light');
        document.body.style.backgroundColor = 'white';
        showAlert("Light mode has been enabled", "success");
        document.title = 'MyApp - light mode';
        }
      };

  return (
        <>
        {/* <TextForm showAlert={showAlert} heading="Enter the text to analyse below" mode={mode}   /> */}
        {/* // <About/>
        //  <Home /> */}
    <Router>
      <Navbar title='My-App' about='About Us' mode={mode} toggleMode={toggleMode} />
      <Alert alert= {alert}/>
      <div className='container my-3'>
        <Routes>
          <Route path="/about" element={<About  mode={mode} />} />
          <Route path="/" element={<TextFormFirst showAlert={showAlert} heading="Enter the text to analyse....!" mode={mode} />} />
        </Routes>
      </div>
    </Router>
    </>
  );
}

export default App;


