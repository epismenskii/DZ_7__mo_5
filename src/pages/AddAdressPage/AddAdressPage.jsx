import React, { useState } from 'react'
import { useNavigate } from "react-router";
import "./style.css"


const AddAdressPage = () => {

    const navigate = useNavigate();

    const [data, setData] = useState({
    address: '',
    houseNumber: '',
    squares: ''
  })

  const onChangeFn = (e) => {
    setData(prev => ({...prev,[e.target.name]: e.target.value}))
  }

      const next_fn = () => {
        localStorage.setItem(
        'apartData',
        JSON.stringify(data)
        )
        navigate("/add_description_apart")
      }

      const pref_fn = () => {
        navigate(-1)
      }

  return (
    <div className='container'>
        <h2>Заполните параметры квартиры</h2>
        <div className='input_area'>
            <input
            name='address'
            value={data.address}
            onChange={onChangeFn} 
            placeholder='Адрес' 
            type="text" 
            />

            <input
            name='houseNumber' 
            value={data.houseNumber}
            onChange={onChangeFn}
            placeholder='Номер дома' 
            type="number" 
            />

            <input 
            name='squares'
            value={data.squares}
            onChange={onChangeFn}
            placeholder='Площадь квартиры' 
            type="number" 
            />

            <div className='btns'>
            <button onClick={pref_fn}>Назад</button>
            <button onClick={next_fn}>Далее</button>
            </div>
        </div>
    </div>
  )
}

export default AddAdressPage