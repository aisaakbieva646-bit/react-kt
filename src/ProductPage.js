import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function BookPage() {
    const { id } = useParams()
    const [book, setBook] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch(`http://localhost:5000/api/product/getproduct/${id}`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Ошибка загрузки книги")
                }
                return res.json()
            })
            .then((data) => {
                setBook(data)
                setLoading(false)
            })
            .catch((err) => {
                console.error(err)
                setLoading(false)
            })
    }, [id])

    if (loading) return <p>Загрузка...</p>
    if (!book) return <p>Книга не найдена</p>

    return (
        <div className='card'>
            <div className='card_top'>
                <img src={book.cover} alt={book.title} />
            </div>
            <div className='card_bottom'>
                <h1>{book.title}</h1>
                <p><strong>Автор:</strong> {book.author}</p>
                <p><strong>Жанр:</strong> {book.genre}</p>
                <p><strong>Год:</strong> {book.year}</p>
                <p><strong>Цена:</strong> {book.price} ₽</p>
                <p>{book.description}</p>
            </div>
        </div>
    )
}