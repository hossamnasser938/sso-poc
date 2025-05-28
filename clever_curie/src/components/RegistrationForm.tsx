import React, { useState, FormEvent } from 'react';
import styles from './LoginForm.module.css';
import axios from 'axios';
import config from '../config';

type UserRole = 'patient' | 'hcp';

interface RegistrationFormData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}

interface Props {
  onSwitchToLogin: () => void;
}

const RegistrationForm: React.FC<Props> = ({ onSwitchToLogin }) => {
  const [formData, setFormData] = useState<RegistrationFormData>({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    role: 'patient' // default role
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${config.apiUrl}/api/register-user`, formData);
      console.log({response});
      alert('success');
      onSwitchToLogin();
    } catch (error) {
      console.error(error);
      alert('failed');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className={styles['login-form-container']}>
      <form onSubmit={handleSubmit} className={styles['login-form']}>
        <h2>Register</h2>
        <div className={styles['form-group']}>
          <label htmlFor="firstName">First Name:</label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </div>
        <div className={styles['form-group']}>
          <label htmlFor="lastName">Last Name:</label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </div>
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
        <div className={styles['form-group']}>
          <label htmlFor="role">Role:</label>
          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
            className={styles['form-select']}
          >
            <option value="patient">Patient</option>
            <option value="hcp">Healthcare Provider</option>
          </select>
        </div>
        <button type="submit">Register</button>
        <p className={styles['switch-form']}>
          Already have an account?{' '}
          <button type="button" onClick={onSwitchToLogin} className={styles['switch-button']}>
            Login here
          </button>
        </p>
      </form>
    </div>
  );
};

export default RegistrationForm; 