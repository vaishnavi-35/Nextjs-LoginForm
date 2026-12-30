"use client";

import React, { useState } from "react";
import "./page.css";

function login(){
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  function containsCap(password: string): boolean{
    if(!/[A-Z]/.test(password)){
      setMessage("Password must contain one capital letter");
      return false;
    }
    return true;
  }

  function containsNum(password: string): boolean{
    if(!/[0-9]/.test(password)){
      setMessage("Password must contain one number");
      return false;
    }
    return true;
  }

  function containsSpecial(password: string): boolean{
    if(!/[!@#$%^&*()<>.?~`,|]/.test(password)){
      setMessage("Password must contain one special character");
      return false;
    }
    return true;
  }

  function checkLength(password: string): boolean{
    if(password.length >= 8){
      return true;
    }
    setMessage("Password contain atleast 8 character");
    return false;
  }

 function isNonContinuousNum(password: string): boolean {
    let arr = password.match(/[0-9]/g);

    if (arr === null) {
      return true;
    }

    for (let i = 0; i < arr.length - 2; i++) {
      let a = Number(arr[i]);
      let b = Number(arr[i + 1]);
      let c = Number(arr[i + 2]);
      
      if (
        (b - a === 1 && c - b === 1) ||
        (a - b === 1 && b - c === 1)
      ) {
        setMessage("Password must not contain continuous numbers");
        return false;
      }
    }
    return true;
  }

function isNonContinuousAlpha(password: string): boolean {
    let value = password.toLowerCase();
    let arr = value.match(/[a-z]/g);

    if (arr === null) {
      return true;
    }

    for (let i = 0; i < arr.length - 2; i++) {
      let a = arr[i].charCodeAt(0);
      let b = arr[i + 1].charCodeAt(0);
      let c = arr[i + 2].charCodeAt(0);

      if (
        (b === a + 1 && c === b + 1) ||
        (b === a - 1 && c === b - 1)
      ) {
        setMessage("Password must not contain continuous alphabets");
        return false;
      }
    }
    return true;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault();

    if(containsCap(password) && containsNum(password) && containsSpecial(password) && isNonContinuousNum(password) && isNonContinuousAlpha(password) && checkLength(password)){
      setIsSuccess(true);
      setMessage("Login Successful!");
    }
    else{
      setIsSuccess(false);
      setMessage("Login UnSuccessful!");
    }    
  }
  return(
    <div className="container">
      <div className="login-box">
        <h2>Login Page</h2>
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input type="email" placeholder="Enter your Email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
          <label>password</label>
          <input type={showPassword ? "text" : "password"} placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)}/>
           <div className="show-password">
            <input type="checkbox" checked={showPassword} onChange={() => setShowPassword(!showPassword)}/>
            <span>Show Password</span>
          </div>
          <button type="submit">Login</button>
          <p className={isSuccess ? "success" : "error"}>{message}</p>
        </form>
      </div>
    </div>
  );
}
export default login;
