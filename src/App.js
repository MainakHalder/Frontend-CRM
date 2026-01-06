import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainPage from "./pages/MainPage";
import Leads from "./features/leads/leads";
import Agents from "./features/agents/agents";
import Report from "./features/reports/report";
import AddLeads from "./features/leads/AddLeads";
import AddComments from "./features/leads/AddComments";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/leads/:id" element={<Leads />} />
          <Route path="/agents" element={<Agents />} />
          <Route path="/report" element={<Report />} />
          <Route path="/addLeads" element={<AddLeads />} />
          <Route path="/addLeads/:id" element={<AddLeads />} />
          <Route path="/addComments/:leadId" element={<AddComments />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
