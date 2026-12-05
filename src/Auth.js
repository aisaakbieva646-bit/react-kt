import React from 'react'
import { useState } from 'react';
export default function Auth() {

      const [email , setEmail] = useState("")
      const [password , setPassword] = useState("")
      console.log(email , password);
      
      const handleRegister = async() =>{
          if (!email || !password) {
              alert("Заполните все поля")
              return
          }
      
      const data = { email , password}
      try {
      const response = await fetch("http://localhost:5000/api/user/login" , {
          method: "POST",
          headers: {
              'Content-Type': "application/json"
          },
          body: JSON.stringify(data)
      })
  
      const result = await response.json()
  
      if (!response.ok) {
          throw new Error(data.message || "Ошибка при регистрации")
      }
  
      localStorage.setItem("token" , data.token)
       
      // return data
    } catch (error) {
      alert(error)
    }
  
  
  }

  return (
    <>
    
    <div className='auth_box'>
        <div>
            <label>Введите почту</label>
            <input type='email' placeholder='Почта' onChange={(e)=> setEmail(e.target.value)}/>
        </div>
        <div>
            <label>Введите пароль</label>
            <input type='password' placeholder='Пароль' onChange={(e)=> setPassword(e.target.value)}/>
        </div>
        <button onClick={()=> handleRegister()}>Войти</button>
    </div>
    
    
    </>
  )
}
