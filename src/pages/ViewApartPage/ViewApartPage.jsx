import React from 'react'
import { useNavigate } from "react-router";
import "./style.css"


const ViewApartPage = () => {

    const apartmentData = JSON.parse(
    localStorage.getItem('apartData')
  ) || {}
    const description =
    localStorage.getItem('description')

    const navigate = useNavigate();
    
        const next_fn = () => {
        navigate("/")
          }

        const pref_fn = () => {
        navigate(-1)
          }

  return (
    <div className='container'>
        <div className='check_info'>
            <p>Адрес:</p>
            <div className='field'>
                {apartmentData.address}
            </div>
            <p>Номер дома:</p>
            <div className='field'>
                {apartmentData.houseNumber}
            </div>
            <p>Площадь квартиры:</p>
            <div className='field'>
                {apartmentData.squares}
            </div>
            <p>Описание:</p>
            <div className='field'>
                {description}
            </div>
            <div className='btns'>
                <button onClick={pref_fn}>Назад</button>
                <button onClick={next_fn}>Сохранить и вернуться на главную</button>
            </div>
        </div>
    </div>
  )
}

export default ViewApartPage