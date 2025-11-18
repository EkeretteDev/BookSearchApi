import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom'
import React from 'react'
import { AppProvider } from './content.jsx'
import Home from './Pages/Home/Home'
import About from './Pages/About/About'
import BookDetails from './Component/BookDetails/BookDetails'
import BookList from "./Component/BookList/BookList.jsx";


function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}>
            <Route path="about" element={<About />} />
            <Route path="/book" element={<BookList />} />
            <Route path="book/:id" element={<BookDetails />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App
