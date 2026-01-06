import { useEffect } from "react";
import { fetchAgents } from "./salesAgentSlice";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Spinners from "../../components/Spinners";
const Agents = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchAgents());
  }, [dispatch]);
  const { status, agents } = useSelector((state) => state.agents);
  console.log(agents);
  return (
    <>
      <div>
        <header className="border border-bottom rounded border-2 p-3">
          <h1 className="text-center">Agents</h1>
        </header>
        {status === "loading" && <Spinners />}
        <div className="row">
          <div className="col-md-3" style={{ height: "100%" }}>
            <nav className="border border-2 d-flex flex-column navbar bg-body-tertiary py-5">
              <div className="container-fluid">
                <ul className="navbar-nav">
                  <li className="nav-item">
                    <Link className="nav-link" to="/">
                      Leads
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/agents">
                      Agents
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/leads">
                      Sales
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/report">
                      Reports
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/leads">
                      Settings
                    </Link>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
          <div className="col-md-9">
            <div className="p-3 bg-body-tertiary border">
              {agents.map((agent, index) => (
                <div className="p-3 border" key={index}>
                  <h2>Agent - {index + 1}</h2>
                  <div className="p-3">
                    <h4>
                      <strong>Name: </strong>
                      {agent.name}
                    </h4>
                  </div>
                  <div className="p-3">
                    <h4>
                      <strong>Email: </strong>
                      {agent.email}
                    </h4>
                  </div>
                  <button className="btn btn-primary text-center">
                    Edit Agent
                  </button>
                </div>
              ))}
            </div>
            <button className="text-center btn btn-danger m-3">
              Add Agent
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
export default Agents;
