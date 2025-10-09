import React, { useState } from 'react';
import './UserMode.css';
import Login from '../login/Login';

const UserMode = () => {
  const [selectedValue, setSelectedValue] = useState('user');
  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(true)
  const [login,setLogin] = useState(false)

  const handleCollapse = (e) =>{
    e.stopPropagation()
    setIsCollapsed(!isCollapsed)
  }

  const handleOptionClick = (value) => {
    setSelectedValue(value);
    setIsOpen(false); // collapse after selection
  };

  const loginClick = () =>{
    if(selectedValue === 'admin'){
        setLogin(true)
    }
  }
  return (
    <div > 
    <div className='usermode' onClick={e=>handleCollapse(e)}>
        Select user mode  &#9662;
    </div>
        {
            !isCollapsed &&  
        
        <div className="user-mode-wrapper">
      <h2>Select User Mode</h2>

      <div className="dropdown-wrapper">
        <div 
          className="dropdown-header" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {selectedValue.charAt(0).toUpperCase() + selectedValue.slice(1)}
          <span className={`arrow ${isOpen ? 'open' : ''}`}>&#9662;</span>
        </div>

        <div className={`dropdown-options ${isOpen ? 'open' : ''}`}>
          <div className="option" onClick={() => handleOptionClick('admin')}>Admin</div>
          <div className="option" onClick={() => handleOptionClick('user')}>User</div>
        </div>
      </div>

      <p className="selected-text">You selected: <strong>{selectedValue}</strong></p>
      {selectedValue === 'admin' && <button onClick={loginClick}>Login</button>}
      {login && <Login/>}
    </div>
    }
    </div>
  );
};

export default UserMode;
