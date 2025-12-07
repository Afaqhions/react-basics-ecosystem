import './App.css'
import CardData from './Components/CardData.jsx'
import Name from './Components/Name.jsx'
import Counter from './Components/Counter.jsx'

import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Form from './Components/Form.jsx'

const data = [
  { id: 1, name: "Ali", age: 23, gender: "Male" },
  { id: 2, name: "Ahmed", age: 24, gender: "Male" },
  { id: 3, name: "Aliha", age: 23, gender: "Female" },
  { id: 4, name: "Nimra", age: 23, gender: "Female" },
]

// Home Component
function Home() {
  return (
    <>
      <h1>Hello</h1>
      <Name name="Ali" age="30" />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>

      {/* Navigation */}
      <Link to="/">Home</Link> |{" "}
      <Link to="/counter">Counter</Link> |{" "}
      <Link to="/card-data">Card Data</Link> |{" "}
      <Link to="/form">Form</Link>

      <br /><br />

      {/* Routing Only Here */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/card-data" element={<CardData data={data} />} />
        <Route path="/form" element={<Form />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App;
