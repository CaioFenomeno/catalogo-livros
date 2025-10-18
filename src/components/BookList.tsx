import React, { useEffect, useState } from "react";
import axios from "axios";
import { Book } from "../types";
import BookItem from "./BookItem";
import BookForm from "./BookForm";
import { API_BASE_URL } from "../api";

const BookList: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);

  const fetchBooks = async () => {
    try {
      const response = await axios.get<Book[]>(API_BASE_URL);
        setBooks(response.data);
    } catch (error) {
      console.error("Erro ao buscar livros:", error);
    }
  };


  const addBook = async (book: Book) => {
    try {
      const response = await axios.post<Book>(API_BASE_URL, book);
      setBooks([...books, response.data]);
    } catch (error) {
      console.error("Erro ao adicionar livro:", error);
    }
  };

  const deleteBook = async (id: string) => {
    try {
      await axios.delete(`${API_BASE_URL}/${id}`);
      setBooks(books.filter((book) => book._id !== id));
    } catch (error) {
      console.error("Erro ao remover livro:", error);
    }
  };

  const toggleBookStatus = async (book: Book) => {
    try {!book._id) return;
        const updatedStatus = book.status === "Lido" ? "Não lido" : "Lido";
        try {
            await axios.put(`${API_BASE_URL}/${book._id}`, 
                setBooks((prev) =>
                    prev.map((b) =>
                        b._id === book._id ? { ...b, status: updatedStatus } : b
                    )
                );
        } catch (error) {
            console.error("Erro ao atualizar status do livro:", error);
        }

                
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    return (
        <div>
            <h1>Catálogo de Livros</h1>
            <BookForm onAdd={addBook} />
            {books.map((book) => (
                <BookItem
                    key={book._id}
                    book={book}
                    onDelete={deleteBook}
                    onToggleStatus={toggleBookStatus}
                />
            ))}
        </div>
    );
}
                
export default BookList;