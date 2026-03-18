import SlideText from './comp/SlideText';
import './App.css';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import Profile from './comp/Profile';
import SignUp from './comp/SignUp';
import Contact from './comp/Contact';


function App() {
  return (
    <Router>
      <div className="App">
        <article className='header'>
          <h2> UI/UX Design</h2>
          <div className='menu'>
            <NavLink to='/Slide'> Slide </NavLink>
            <NavLink to='/Profile'> Profile </NavLink>
            <NavLink to='/SignUp'> Sign Up </NavLink>
            <NavLink to='/Contact'> Contact </NavLink>
          </div>
        </article>

        <article>
        
          <Routes>
            <Route path="/Slide" element={<SlideText />} />
            <Route path="/Profile" element={<Profile />} />
            <Route path="/SignUp" element={<SignUp />} />
            <Route path="/Contact" element={<Contact />} />
          </Routes>
        </article>
      </div>
    </Router>
  );
}

export default App;
