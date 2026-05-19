import React from 'react'
import { useNavigate } from "react-router"
import "./style.css"



const MainPage = () => {

      const navigate = useNavigate();

      const next_fn = () => {
        navigate("/add_apart_address")
      }

  return (
    <div className='container'>  
        <div className="header">
            <button className="start_btn" onClick={next_fn}>Добавить квартиру</button>
        </div>
        
        <div className='info'>
            <h1>О нас</h1>
            <p>Мы предоставляем услуги по долгосрочной и посуточной аренде квартир. В любой момент вы также можете начать сдавать свою квартиру, заполнив необходимую информацию. Для предоставления данных о квартире, пожалуйста, нажмите на кнопку в правом верхнем углу.</p>
        </div>
    </div>
  )
}

export default MainPage