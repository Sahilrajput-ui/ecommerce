import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom';
import './Login.css'

const Login = () => {
  const { register, handleSubmit,watch, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const [showForgot, setShowForgot] = useState(false)
  


  const submit = (data) => {

    const postData = JSON.parse(localStorage.getItem("users")) || [];
    const userExist = postData.find((item) => {
      return item.email === data.email && item.password === data.password;
    })
    if (userExist) {
     

      const addData = JSON.parse(localStorage.getItem("users"))
      const loggedUser = addData.find((item) => {
        return item.email === data.email
      })
      localStorage.setItem("loggedUser",JSON.stringify(loggedUser))
      console.log(loggedUser, "logged-user")
       alert(" login successfull")
       navigate('/home')
      

    } else {
      alert("user not register! please register your id")
    }

    console.log("User login data:", data);
  };


  const handleForgot = (data) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const index = users.findIndex((item) => {
      return item.email === data.email

    })
    if (index !== -1) {
      users[index].password = data.newPassword
      console.log(users, "users after changing")
      // existingUser.password = data.newPassword;
      localStorage.setItem("users", JSON.stringify(users));
      alert("Password reset successful!");
      setShowForgot(false);
    } else {
      alert("Email not found. Please register first.");
    }
  };



  return (
    <div>
        {!showForgot ? (
        <form onSubmit={handleSubmit(submit)} >
          <h2 >
            Welcome Back 
          </h2>
          <p>
            Login to your account
          </p>

          <div>
            <label>Email</label>
            <input
              type="email"
              
              {...register("email", {
                required: { value: true, message: "Email is required" },
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email format",
                },
              })}
            />
            
          </div>


          <div>
            <label >Password</label>
            <input
              type="password"
             
              {...register("password", {
                required: { value: true, message: "Password doesn't match" },
                minLength: { value: 6, message: "Minimum 6 characters allowed" },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
                  message: "Password must contain uppercase, lowercase & number",
                },
              })}
            />
           
          </div>

          <button
            type="submit">
               Login
          </button>

          <span
            onClick={() => setShowForgot(true)}>
            
           Forgot Password?
          </span>

          <span
            onClick={() => navigate("/signup")}>
           
          
            Don’t have an account? Sign Up
          </span>

        </form>) :
        (
          <form onSubmit={handleSubmit(handleForgot)} >
            <h2>Reset Password</h2>
            <div>
                <label>Email</label>
            <input type="email" {...register("email", {
              required: "Email is required"
            })} />
            </div>
           

           <div>
            <label>New Password</label>
            <input type="password" {...register("newPassword", {
              required: "NewPassword is required"
            })} />
            </div>
           

            <button type="submit">Reset</button>


            <span
              onClick={() => setShowForgot(false)}
              style={{ color: "blue", cursor: "pointer" }}>
            
              Back to Login
            </span>
          </form>
        )}


    </div>
  )
}

export default Login