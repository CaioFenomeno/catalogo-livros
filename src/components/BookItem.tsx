import React from "react";
import { Book, BookItemProps } from "../types";

const BookItem: React.FC<BookItemProps> = ({ book, onDelete, onToggleStatus }) => {
  return (
    <div style={{ marginBottom: "10px" }}>
      <strong>{book.title}</strong> - {book.author} - <em>{book.status}</em>

      <button
        onClick={() => onToggleStatus && onToggleStatus(book)}
        style={{ marginLeft: "10px" }}
      >
        {book.status === "Lido" ? "Marcar como Não lido" : "Marcar como Lido"}
      </button>

      <button
        onClick={() => onDelete(book._id!)}
        style={{ marginLeft: "10px" }}
      >
        Remover
      </button>
    </div>
  );
};

export default BookItem;
