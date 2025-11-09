import { Routes, Route } from "react-router-dom";
import Nav from "./Nav";
import ContactPage from "./ContactPage";
import SuccessPage from "./Success";

function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<ContactPage />} />
        <Route path="/success" element={<SuccessPage />} />
      </Routes>
    </>
  );
}

export default App;
