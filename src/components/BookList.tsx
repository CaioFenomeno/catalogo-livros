import React, { useEffect, useState } from "react";
import axios from "axios";
import { Book } from "../types";
import BookItem from "./BookItem";
import BookForm from "./BookForm";
import { API_BASE_URL } from "../api";

const BookList: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);

  // Buscar livros da API
  const fetchBooks = async () => {
    try {
      const response = await axios.get<Book[]>(API_BASE_URL);
      setBooks(response.data);
    } catch (error) {
      console.error("Erro ao buscar livros:", error);
    }
  };

  // Adicionar livro
  const addBook = async (book: Book) => {
    try {
      const response = await axios.post<Book>(API_BASE_URL, book);
      setBooks((prev) => [...prev, response.data]);
    } catch (error) {
      console.error("Erro ao adicionar livro:", error);
    }
  };

  // Remover livro
  const deleteBook = async (id: string) => {
    try {
      await axios.delete(`${API_BASE_URL}/${id}`);
      setBooks((prev) => prev.filter((book) => book._id !== id));
    } catch (error) {
      console.error("Erro ao remover livro:", error);
    }
  };

  // Alternar status do livro
  const toggleBookStatus = async (book: Book) => {
    if (!book._id) return;

    // ⚡ Envia objeto sem _id para a API
    const updatedBook = {
      title: book.title,
      author: book.author,
      status: book.status === "Lido" ? "Não lido" : "Lido",
    } as const;

    try {
      await axios.put(`${API_BASE_URL}/${book._id}`, updatedBook);

      // Atualiza o estado local apenas com o status
      setBooks((prev) =>
        prev.map((b) =>
          b._id === book._id ? { ...b, status: updatedBook.status } : b
        )
      );
    } catch (error) {
      console.error("Erro ao atualizar status do livro:", error);
    }
  };

  // Carregar livros ao iniciar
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
};

export default BookList;
