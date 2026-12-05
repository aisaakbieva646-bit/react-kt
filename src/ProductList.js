import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import BookCard from './ProductCard'

export default function BookList({ addToCart }) {
    const [books, setBooks] = useState([])

    useEffect(() => {
   
        fetch("http://localhost:5000/api/product/getproducts")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Ошибка загрузки книг")
                }
                return res.json()
            })
            .then((data) => {
                setBooks(data)
            })
            .catch((err) => {
                console.error(err)
            })
    }, [])

    return (
        <div className='product_list'>
            <h1>Книги</h1>
            <div className='product_cards'>
                {books.map(elem => {
                    return (
                        <BookCard key={elem._id} elem={elem} addToCart={addToCart} />
                    )
                })}
            </div>
        </div>
    )
}