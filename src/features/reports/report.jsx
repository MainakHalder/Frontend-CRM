import { useEffect } from "react";
import { fetchLeads } from "../leads/leadSlice";
import { fetchAgents } from "../agents/salesAgentSlice";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";
import Spinners from "../../components/Spinners";

ChartJS.register(ArcElement, Tooltip, Legend);

const Report = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchLeads());
    dispatch(fetchAgents());
  }, [dispatch]);
  const { status, leads, error } = useSelector((state) => state.leads);
  const { agents } = useSelector((state) => state.agents);
  console.log(leads);
  const closedLeads = leads.filter(({ status }) => status !== "New").length;
  const openLeads = leads.length - closedLeads;
  const data = {
    labels: ["Red", "blue"],
    datasets: [
      {
        label: `No of closed leads: ${closedLeads}`,
        data: [closedLeads, openLeads],
        backgroundColor: ["rgba(255, 99, 132, 1)", "rgba(54, 162, 235, 1)"],
        borderColor: ["rgba(255, 99, 132, 1)", "rgba(54, 162, 235, 1)"],
        borderWidth: 1,
      },
    ],
  };
  const totalLeadsByAgents = leads.reduce((acc, { salesAgent }) => {
    if (acc?.salesAgent?.name) {
      acc[salesAgent?.name] += 1;
    } else {
      acc[salesAgent?.name] = 1;
    }
    return acc;
  }, {});
  const data1 = {
    labels: Object.keys(totalLeadsByAgents),
    datasets: [
      {
        label: "No of leads",
        data: Object.values(totalLeadsByAgents),
        backgroundColor: "rgba(54, 162, 235, 1)",
        borderColor: "rgba(255, 99, 132, 1)",
        borderWidth: 4,
      },
    ],
  };
  return (
    <>
      <div>
        <header className="border border-bottom rounded border-2 p-3 bg-primary text-light">
          <h1 className="text-center">Anvaya CRM Reports</h1>
        </header>
        {status === "loading" && <Spinners />}
        <div className="row">
          <div className="col-md-3 mt-3">
            <nav className="border border-2 d-flex flex-column navbar bg-body-tertiary py-5">
              <div className="container-fluid">
                <ul className="navbar-nav">
                  <li className="nav-item mb-5">
                    <Link className="nav-link" to="/">
                      <strong className="fs-5 text-primary">
                        Back to Dashboard
                      </strong>
                    </Link>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
          <div className="col-md-9">
            <div className="p-3 bg-body-tertiary border border-bottom">
              <h2>Report Overview</h2>
            </div>
            <div className="p-3 bg-body-tertiary border border-bottom">
              <h2>Total Leads</h2>
              <div
                className="text-center"
                style={{ height: "25%", width: "25%" }}
              >
                <Pie data={data} />
                <p>Lead closed: Red</p>
                <p>Lead opened: Blue</p>
              </div>
            </div>
            <div className="p-3 bg-body-tertiary border border-bottom">
              <h2>Leads by Agent</h2>
              <div
                className="text-center"
                style={{ height: "25%", width: "25%" }}
              >
                <Pie data={data1} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Report;
