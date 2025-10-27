import { Routes, Route } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Home from '../pages/Home'
import TestFirebase from "../TestFirebase";
import Layout from '../components/Layout'
import AddES6 from "../pages/JavaScript/AddES6";
import "/index.css";

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/:id" element={<Layout/>} />
          <Route path="/test" element={<TestFirebase />} />
          <Route path="/add" element={<AddES6 />} />
        </Routes>
      </main>
    </div>
  );
}

export default App

