import React from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import '../index.css';
import StudentDashboard from './StudentDashboard';



const Login = () => {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', { email, password });

      if (response.data.success) {
        login(response.data.user);
        localStorage.setItem('token', response.data.token);

        if (response.data.user.role === 'Super Admin') {
          navigate('/admin/dashboard');
        } else if (response.data.user.role === 'teacher') {
          navigate('/teacher/dashboard');
        } else {
          navigate('/student/dashboard');
        }
      }
    } catch (err) {
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else {
        setError("An error occurred. Please try again.");
      }
    }
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen font-poppins 
      bg-gradient-to-b from-slate-800 from-50% to-gray-200 to-50% gap-2">
      
      <h1 className="text-4xl font-bold text-teal-400 mb-2">Nexus</h1>
      <h3 className="text-lg text-gray-300 mb-8">
        Your gateway to the <span className="text-teal-500 font-semibold">EduDesk</span> panel
      </h3>

      <form 
        className="bg-white shadow-lg rounded-2xl px-12 py-10 w-[32rem] space-y-7"
        onSubmit={handleSubmit}
      >
        {error && (
          <div className="bg-red-100 border border-red-300 text-red-600 px-4 py-2 rounded-lg text-sm mb-3">
            {error}
          </div>
        )}

        <div className="flex flex-col">
          <label htmlFor="email" className="text-gray-700 font-medium mb-1">Email</label>
          <input
            type="text"
            id="email"
            placeholder="Enter your email"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 
            focus:ring-teal-500 focus:border-transparent transition"
            onChange={(e) => setEmail(e.target.value)} 
            required
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="password" className="text-gray-700 font-medium mb-1">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 
            focus:ring-teal-500 focus:border-transparent transition"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div className="flex justify-end mt-2">
            <a href="#" className="text-sm text-teal-500 hover:underline">
              Forgot Password?
            </a>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-teal-500 hover:bg-teal-600 text-white font-semibold 
          py-2 rounded-lg shadow-md transition duration-200"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
