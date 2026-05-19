import React, { useEffect, useState } from 'react'
import { useNavigate } from "react-router";
import "./style.css"

const AddDescriptionPage = () => {

      const navigate = useNavigate();

      const [description, setDescription] = useState("")

      const next_fn = () => {
        localStorage.setItem(
        'description',
        description
        )
        
        navigate("/view_apart")
      }
      
      const pref_fn = () => {
        navigate(-1)
      }



  return (
    <div className='container'>
        <div className='description'>
            <h2>Добавьте описание квартиры</h2>
            <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder='Введите описание' 
                name="description"
                maxLength={300}>
            </textarea>
            <p>Символов: {description.length}/300</p>
            <div className='btns'>
                <button onClick={pref_fn}>Назад</button>
                <button onClick={next_fn}>Далее</button>
            </div>
        </div>
    </div>
  )
}

export default AddDescriptionPage