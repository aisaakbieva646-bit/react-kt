import { useState } from "react";

export default function AddBook() {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [genre, setGenre] = useState("");
    const [year, setYear] = useState("");
    const [price, setPrice] = useState("");
    const [quantity, setQuantity] = useState("");
    const [description, setDescription] = useState("");
    const [cover, setCover] = useState("");

    const handleAddBook = async () => {
        if (!title || !author || !price) {
            alert("Заполните все данные!");
            return;
        }

        const data = {
            title,
            author,
            genre,
            year,
            price,
            quantity,
            description,
            cover
        };

        try {
            const response = await fetch("http://localhost:5000/api/product/addproduct", {
                method: "POST",
                headers: {
                    'Content-Type': "application/json"
                },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                alert("Книга успешно добавлена!");
            }

            const result = await response.json()

            alert("Книга успешно добавлена")
            if(response.ok){
                throw new Error("Ошибка при добавлении книги :" + result.message)
            }
        } catch (err) {
          
        }
    }; 

    return (
        <>
<h1>Добавление книги</h1>
<div>
    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Название книги" />
    <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Автор" />
    <input type="text" value={genre} onChange={(e) => setGenre(e.target.value)} placeholder="Жанр" />
    <input type="number" value={year} onChange={(e) => setYear(e.target.value)} placeholder="Год издания" />
    <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Цена" />
    <input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="Кол-во" />
    <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Описание" />
    <input type="text" value={cover} onChange={(e) => setCover(e.target.value)} placeholder="Ссылка на обложку" />
    <button onClick={() => handleAddBook()}>Добавить</button>
</div>
        </>
    );
}