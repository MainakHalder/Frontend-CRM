import { useEffect, useState } from "react";
import { fetchLeads } from "../features/leads/leadSlice";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Spinners from "../components/Spinners";
const MainPage = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchLeads());
  }, [dispatch]);
  const { status, leads } = useSelector((state) => state.leads);
  const [checkStat, setCheckStat] = useState([]);
  const getLeadsStatus = leads.reduce(
    (acc, cur) => ({ ...acc, [cur.status]: (acc[cur.status] || 0) + 1 }),
    {}
  );
  const changeStatus = (event) => {
    if (event.target.checked) {
      setCheckStat([...checkStat, event.target.value]);
    } else {
      setCheckStat(checkStat.filter((stat) => stat !== event.target.value));
    }
  };

  const filteredLeads =
    checkStat.length === 0
      ? leads
      : leads.filter((lead) => checkStat.includes(lead.status));
  return (
    <>
      <header
        className="border border-bottom rounded border-2 p-3 bg-primary"
        style={{ width: "100%" }}
      >
        <h1 className="text-center text-light">Anvaya CRM Dashboard</h1>
      </header>
      <div>
        <div className="row d-flex flex-row flex-wrap">
          <div className="col-md-3">
            <nav className="border border-2 d-flex flex-column navbar bg-body-tertiary py-5">
              <div className="container-fluid">
                <ul className="navbar-nav">
                  <li className="nav-item mb-5 ms-5">
                    <Link className="nav-link" to="/">
                      <strong className="fs-5 text-primary">Leads</strong>
                    </Link>
                  </li>
                  <li className="nav-item my-5 ms-5">
                    <Link className="nav-link" to="/agents">
                      <strong className="fs-5 text-primary">Agents</strong>
                    </Link>
                  </li>
                  <li className="nav-item my-5 ms-5">
                    <Link className="nav-link" to="/leads">
                      <strong className="fs-5 text-primary">Sales</strong>
                    </Link>
                  </li>
                  <li className="nav-item my-5 ms-5">
                    <Link className="nav-link" to="/report">
                      <strong className="fs-5 text-primary">Report</strong>
                    </Link>
                  </li>
                  <li className="nav-item mt-5 ms-5">
                    <Link className="nav-link" to="/leads">
                      <strong className="fs-5 text-primary">Settings</strong>
                    </Link>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
          <div className="col-md-9">
            {status === "loading" && (
              <div className="my-5 mx-5">
                <Spinners />
              </div>
            )}
            <div className="row">
              {filteredLeads.map(
                ({ _id, name, status, source, salesAgent }) => (
                  <div
                    className="col-md-3 m-3 p-3 bg-body-tertiary border border-bottom"
                    key={_id}
                  >
                    <h2>
                      <Link
                        to={`/leads/${_id}`}
                        style={{ textDecoration: "none" }}
                      >
                        {name}
                      </Link>
                    </h2>
                    <p>
                      <strong>Status: </strong>
                      {status}
                    </p>
                    <p>
                      <strong>Source: </strong>
                      {source}
                    </p>
                    <p>
                      <strong>Agent: </strong>
                      {salesAgent.name}
                    </p>
                  </div>
                )
              )}
              <div className="py-3 border bg-body-tertiary mx-3">
                <strong className="fs-5 text-primary">Lead Status</strong>:
                <div>
                  <ul
                    style={{ listStyle: "none" }}
                    className="list-group list-group-flush "
                  >
                    {Object.entries(getLeadsStatus).map(([stat, count]) => (
                      <li key={stat} className="list-group-item">
                        - <strong>{stat}</strong>: {count} Leads
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="d-flex justify-content-center flex-column">
                <h2 className="text-primary">Quick Filters:</h2>
                <div className="d-flex flex-row flex-wrap justify-content-around">
                  {Object.keys(getLeadsStatus).map((stat) => (
                    <div key={stat}>
                      <label htmlFor={stat}>{stat}</label>{" "}
                      <input
                        type="checkbox"
                        value={stat}
                        onChange={(event) => changeStatus(event)}
                      />
                    </div>
                  ))}
                </div>
                <Link
                  className="justify-content-center btn btn-primary my-3"
                  to="/addLeads"
                >
                  Add Leads
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default MainPage;
