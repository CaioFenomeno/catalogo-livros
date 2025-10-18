// src/App.tsx
import React from "react";
import BookList from "./components/BookList";

const App: React.FC = () => {
  return (
    <div style={{ padding: "16px" }}>
      <BookList />
    </div>
  );
};

export default App;
