
import React from 'react';
import './App.css';
import{BrowserRouter,Routes,Route} from 'react-router-dom';
import Registration from './Registration/Registration';
import LoginPage from './LoginPage/LoginPage';
import Homee from './Homee/Homee';
import Homee2 from './Homee2/Homee2';
import Homee3 from './Homee3/Homee3';
import Notification from './Notification/Notification';
import Explore from './Explore/Explore';
import Saved from './Saved/Saved';
import Live from './Live/Live';
import Trending from './Trending/Trending';
import Analytic from './Analytic/Analytic';
import Setting from './Setting/Setting';



function App() {
  
  return (
<div className="App">
      <BrowserRouter>
     <Routes>
      <Route path='/' element={<Registration/>}/>
       <Route path='/LoginPage' element={<LoginPage/>}/>
       <Route path='/Homee' element={<Homee/>}/>
       <Route path='/Homee2' element={<Homee2/>}/>
       <Route path='/Homee3' element={<Homee3/>}/>
        <Route path='/Notification' element={<Notification/>}/>
        <Route path='/Explore' element={<Explore/>}/>
        <Route path='/Saved' element={<Saved/>}/>
        <Route path='/Live' element={<Live/>}/>
        <Route path='/Trending' element={<Trending/>}/>
        <Route path='/Analytic' element={<Analytic/>}/>
        <Route path='/Setting' element={<Setting/>}/>
      
      </Routes>
     </BrowserRouter>
      </div>
      
      
  );
}

export default App;
