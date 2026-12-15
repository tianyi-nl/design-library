import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Button from "./components/Button"
import Input from "./components/Input"
import Loader from './components/Loader';
import Tab from './components/Tab'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route path="button" element={<Button />} />
          <Route path="input" element={<Input />} />
           <Route path="Loader" element={<Loader />} />
           <Route path="Tab" element={<Tab />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
