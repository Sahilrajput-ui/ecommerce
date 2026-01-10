import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Error from "./Error";
import { useForm } from "react-hook-form";
import { FaUserCircle } from "react-icons/fa";

import "./SignUp.css";

const SignUp = () => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm();
  const password = watch("password");
  const navigate = useNavigate();
  const [sign, setSign] = useState({
    first_name: "",
    last_name: "",
    email: "",
    mobile: "",
    password: "",
    confirm_password: "",
  });

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) => setSign(data))
      .catch((err) => console.log(err));
  }, []);

  const submit = (data) => {
    let emailExists;
    console.log(data);
    const previousData = JSON.parse(localStorage.getItem("users")) || [];
    if (previousData?.length) {
      emailExists = previousData.find((item) => {
        return item.email === data.email;
      });
    }

    console.log(emailExists, "emailexist");

    if (emailExists) {
      alert("this email is already exist! used another email");
    } else {
      if (previousData) {
        const dataToSet = [...previousData, data];
        localStorage.setItem("users", JSON.stringify(dataToSet));
      } else {
        localStorage.setItem("users", JSON.stringify([data]));
      }
      alert("User Registered successfully");
      navigate("/login");
    }
  };

  return (
    <div className="signup-container">
      <form onSubmit={handleSubmit(submit)}>
        <div className="form-icon">
          <FaUserCircle />
        </div>
        <div>
          <label>First Name</label>
          <input
            type="text"
            {...register("first_name", {
              required: { value: true, message: "Name is required" },
            })}
            placeholder="Enter first name"
          />
          <Error errors={errors} name="first_name" />
        </div>

        <div>
          <label>Last name</label>
          <input
            type="text"
            {...register("last_name", {
              required: { value: true, message: "Last name is required" },
            })}
            placeholder="Enter last name"
          />
          <Error errors={errors} name="last_name" />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            {...register("email", {
              required: { value: true, message: "Email is required" },
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Email pattern is wrong",
              },
            })}
            placeholder="Enter your Email"
          />
          <Error errors={errors} name="email" />
        </div>

        <div>
          <label>Mobile</label>
          <input
            {...register("mobile", {
              required: { value: true, message: "Number is required" },
              maxLength: { value: 10, message: "wrong number" },
              onChange: (e) => {
                const NumberOnly = e.target.value.replace(/[^0-9]/g, "");
                if (NumberOnly.length <= 10) {
                  setValue("mobile", NumberOnly);
                }
              },
            })}
            placeholder="Enter Mobile Number"
          />
          <Error errors={errors} name="mobile" />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            {...register("password", {
              required: { value: true, message: "Give strong password" },
              minLength: { value: 6, message: "min 6 character only" },
              pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
                message: "Correct your pattern ",
              },
            })}
            placeholder="Enter Password"
          />
          <Error errors={errors} name="password" />
        </div>

        <div>
          <label>Confirm Password</label>
          <input
            type="password"
            {...register("confirm_password", {
              required: { value: true, message: "Password doesn't match" },
              validate: (value) =>
                value === password || "Password do not match",
            })}
            placeholder="Enter your confirm password"
          />
          <Error errors={errors} name="confirm password" />
        </div>

        <button type="submit">Register</button>
        <span onClick={() => navigate("/login")}>
          {" "}
          Already have an account? Login{" "}
        </span>
      </form>
    </div>
  );
};

export default SignUp;
