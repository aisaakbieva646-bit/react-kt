import React, { useState } from 'react'
import { jsx } from 'react/jsx-runtime'

export default function Reg() {
 
    const [firstname , setFirstName] = useState("")
    const [lastname , setLastName] = useState("")
    const [email , setEmail] = useState("")
    const [password , setPassword] = useState("")
    console.log(firstname , lastname , email , password);
    
    const handleRegister = async() =>{
        if (!firstname || !lastname || !email || !password) {
            alert("Заполните все поля")
            return
        }
    
    const data = {firstname , lastname , email , password}
    try {
    const response = await fetch("http://localhost:5000/api/user/registration" , {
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
            <label>Введите имя</label>
            <input type='text' placeholder='Имя' onChange={(e)=> setFirstName(e.target.value)}/>
        </div>

        <div>
            <label>Введите фамилию</label>
            <input type='text' placeholder='Фамилия' onChange={(e)=> setLastName(e.target.value)} />
        </div>

        <div>
            <label>Введите почту</label>
            <input type='email' placeholder='Почта' onChange={(e)=> setEmail(e.target.value)} />
        </div>

        <div>
            <label>Введите пароль</label>
            <input type='password' placeholder='Пароль' onChange={(e)=> setPassword(e.target.value)} />
        </div>
        <button onClick={() => handleRegister()}>Зарегистрироваться</button>
    </div>
    
    
    </>
  )
}
