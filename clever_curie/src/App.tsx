import React, { useState } from 'react';
import './App.css';
import LoginForm from './components/LoginForm';
import RegistrationForm from './components/RegistrationForm';

type FormType = 'login' | 'register';

function App() {
  const [currentForm, setCurrentForm] = useState<FormType>('login');

  const switchToRegister = () => setCurrentForm('register');
  const switchToLogin = () => setCurrentForm('login');

  return (
    <div className="App">
      {currentForm === 'login' ? (
        <LoginForm onSwitchToRegister={switchToRegister} />
      ) : (
        <RegistrationForm onSwitchToLogin={switchToLogin} />
      )}
    </div>
  );
}

export default App;
