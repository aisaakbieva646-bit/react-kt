import React from 'react'
import { Link } from 'react-router-dom'

export default function BookCard({ elem, addToCart }) {
  return (
    <>
      <Link to={`/product/${elem._id}`}>
        <div className="card">
          <div className="card_top">
           
            <img src={elem.cover} alt={elem.title} />
          </div>
          <div className="card_bottom">
            <h2>{elem.title}</h2>
       
            <p className="author">{elem.author}</p>
            <p>{elem.price} ₽</p>
          </div>
        </div>
      </Link>
      <button onClick={() => addToCart(elem)}>Добавить в корзину</button>
    </>
  )
}