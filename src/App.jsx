import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Button from "./components/Button";
import Input from "./components/Input";
import Loader from "./components/Loader";
import Tab from "./components/Tab";
import Modal from "./components/Modal";
import Accordion from "./components/Accordion";
import CheckboxDocumentation from "./components/CheckBox";
import Badge from "./components/Badge";
import FeedbackBanner from "./components/FeedbackBanner";
import Toasts from "./components/Toasts";
import Tooltip from "./components/Tooltip";
import Radio from "./components/Radio";
import Chip from "./components/Chip/index";
import ChipDocumentation from "./components/Chip/index";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route path="button" element={<Button />} />
          <Route path="input" element={<Input />} />
          <Route path="loader" element={<Loader />} />
          <Route path="tab" element={<Tab />} />
          <Route path="modal" element={<Modal />} />
          <Route path="accordion" element={<Accordion />} />
          <Route path="checkbox" element={<CheckboxDocumentation />} />
           <Route path="badge" element={<Badge />} />
           <Route path="feedbackbanner" element={<FeedbackBanner />} />
           <Route path="toasts" element={<Toasts />} />
            <Route path="tooltip" element={<Tooltip />} />
            <Route path="radio" element={<Radio />} />
            <Route path="chip" element={<ChipDocumentation/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
