import React from 'react'
import './Login.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';




const Login = () => {
  const [form, setform] = useState({
    email: '',
    password: ''
  });
  const navigate = useNavigate()

  const handleChange = (e) => {
    setform({...form, [e.target.name]: e.target.value});

  }
    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
               const res = await axios.post("http://localhost:5000/api/auth/login", form);
               localStorage.setItem("token", res.data.token);
               localStorage.setItem("user", JSON.stringify(res.data.user));
               navigate("/");
        }
        catch(error){
          alert(error.response?.data?.message || "Login failed");
        }
    }
    
 
  return (
    <div className='login-container'>
      <h2 className='login text-center'>Login</h2>
      <form onSubmit={handleSubmit}>
      <div className=" input1 form-floating mb-3">
        <input type="email" value={form.email} name='email' onChange={handleChange} className="form-control" id="floatingInput" placeholder="name@example.com" />
        <label htmlFor="floatingInput">Email address</label>
      </div>
      <div className=" input2 form-floating">
        <input type="password" value={form.password} name='password' onChange={handleChange} className="form-control" id="floatingPassword" placeholder="Password" />
        <label htmlFor="floatingPassword">Password</label>
        <button className='btn'>Login</button>
        <p className='text-center'>Don't have an account? <a href="/register">Register</a></p>
      </div>
      </form>
    </div>
  )
}

export default Login