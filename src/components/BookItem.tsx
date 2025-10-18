import React from "react";
import { BookItemProps } from "../types";
import { on } from "events";

const BookItem: React.FC<BookItemProps> = ({ book, onDelete, onToggleStatus }) => {
  return (
    <div style ={{ border: "1px solid #ccc", margin: "8px", padding: "8px" }}>
        <h3>{book.title}</h3>
        <p>Autor: {book.author}</p>
        <p>Status: {book.status}</p>
        <button onClick={() => onDelete(book._id!)}>Remover</button>
        {onToggleStatus && (
          <button onClick={() => onToggleStatus(book)}>
            Marcar como {book.status === "Lido" ? "Não lido" : "Lido"}
          </button>
        )}
    </div>
    );
};

export default BookItem;