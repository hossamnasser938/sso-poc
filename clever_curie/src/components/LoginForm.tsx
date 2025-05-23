import React, { useState, FormEvent } from 'react';
import styles from './LoginForm.module.css';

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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: Handle form submission
    console.log('Form submitted:', formData);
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