import logo from './logo.svg';
import './App.css';
import React, { useState } from 'react';
import Header from './My Components/Header';
import Todos from './My Components/Todos';
import Footer from './My Components/Footer';


function App() {
  const [todos, setTodos] = useState([
    {
      sno: 1,
      title: "Go to the market",
      desc: "You need to go to the market to buy food"
    },
    {
      sno: 2,
      title: "Go to the mall",
      desc: "You need to go to the mall to buy clothes"
    },
    {
      sno: 3,
      title: "Go to the school",
      desc: "You need to go to the school to learn"
    },
  ]);

  const onDelete = (todo) => {
    console.log("I am onDelete of todo", todo);
    setTodos(todos.filter((e) => e !== todo));
  }

  return (
    <>
      <Header title="My Todos List" />
      <Todos todos={todos} onDelete={onDelete} />
      <Footer />
    </>
  );
}

export default App;
