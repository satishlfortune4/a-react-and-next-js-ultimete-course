import { useState } from "react";
import Logo from "./logo";
import Form from "./form";
import PackingList from "./PackingList";
import Stats from "./Stats";
import Accordion from "./accordion";
import TipCalculator from "./tip-Calculator";

const faqs = [
    {
        title: "What is React?",
        text: "React is a JavaScript library for building user interfaces."
    },
    {
        title: "What is Next.js?",
        text: "Next.js is a React framework for building web applications."
    },
    {
        title: "What is Redux?",
        text: "Redux is a predictable state container for JavaScript applications."
    }
]

export default function App() {
  const [items, setItems] = useState([]);
  function handleAddItem(item) {
    setItems((items) => [...items, item])
  }
  function handleDeleteItem(id) {
    setItems(items => items.filter(item => item.id !== id));
  }
  function hundleToggleItem(id) {
    setItems((items) => items.map((items) => items.id === id ? { ...items, packed: !items.packed } : items))
  }
  function handleClearList() {
    const confirmed = window.confirm("Are you sure you want to clear the list?");
    if (confirmed) setItems([]);
  }
  return (
    <div className="app">
      <Logo />
      <Form onAddItem={handleAddItem} />
      <PackingList
        items={items}
        onDeleteItem={handleDeleteItem}
        onToggleItem={hundleToggleItem}
        onClearListItems={handleClearList} />
      <Stats items={items} />
      <Accordion  data={faqs}/>
      <TipCalculator />
    </div>

  )
}





