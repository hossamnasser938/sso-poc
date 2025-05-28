import React, { useState, FormEvent } from 'react';
import styles from './LoginForm.module.css';
import axios from 'axios';
import config from '../config';

interface LoginFormData {
  email: string;
  password: string;
}

interface Props {
  onSwitchToRegister: () => void;
}

const LoginForm: React.FC<Props> = ({ onSwitchToRegister }) => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: ''
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await axios.post(`${config.apiUrl}/api/login-user`, formData);
      console.log('Response:', response);
      alert('success');
    } catch (error) {
      console.error('Error:', error);
      alert('failed');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className={styles['login-form-container']}>
      <form onSubmit={handleSubmit} className={styles['login-form']}>
        <h2>Login</h2>
        <div className={styles['form-group']}>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className={styles['form-group']}>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Login</button>
        <p className={styles['switch-form']}>
          Don't have an account?{' '}
          <button type="button" onClick={onSwitchToRegister} className={styles['switch-button']}>
            Register here
          </button>
        </p>
      </form>
    </div>
  );
};

export default LoginForm; 