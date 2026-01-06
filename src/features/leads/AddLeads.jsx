import { useEffect, useState } from "react";
import { postLeads } from "./leadSlice";
import { fetchAgents } from "../agents/salesAgentSlice";
import { fetchTags } from "../../extraFeatures/tagsSlice";
import { useDispatch, useSelector } from "react-redux";
import Spinners from "../../components/Spinners";
import { Link } from "react-router-dom";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { updateLeads } from "./leadSlice";

const AddLeads = () => {
  const dispatch = useDispatch();
  const [leadForm, setForm] = useState({
    name: "",
    source: "",
    salesAgent: "",
    status: "",
    tags: [],
    timeToClose: 1,
    priority: "",
  });
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (id && location.state) {
      setForm({
        name: location.state.name,
        source: location.state.source,
        salesAgent: location.state.salesAgent._id,
        status: location.state.status,
        tags: location.state.tags.map((t) => t._id),
        timeToClose: location.state.timeToClose,
        priority: location.state.priority,
      });
    }
    dispatch(fetchAgents());
    dispatch(fetchTags());
  }, [id, dispatch]);
  const { status: agentStatus, agents } = useSelector((state) => state.agents);
  const { status, tags } = useSelector((state) => state.tags);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      dispatch(updateLeads({ id, updatedLead: leadForm }));
      navigate(`/leads/${id}`);
    } else {
      if (!leadForm.source) {
        leadForm.source = "Website";
      }
      if (!leadForm.salesAgent) {
        leadForm.salesAgent = agents[0]._id;
      }
      if (!leadForm.status) {
        leadForm.status = "New";
      }
      if (!leadForm.tags) {
        leadForm.tags = tags[0]._id;
      }
      if (!leadForm.priority) {
        leadForm.priority = "High";
      }
      if (
        leadForm.name &&
        leadForm.source &&
        leadForm.salesAgent &&
        leadForm.status &&
        leadForm.tags.length &&
        leadForm.timeToClose &&
        leadForm.priority
      ) {
        console.log(leadForm);
        dispatch(postLeads(leadForm));
        setForm({
          name: "",
          source: "",
          salesAgent: "",
          status: "",
          tags: [],
          timeToClose: 1,
          priority: "",
        });
      }
    }
  };
  return (
    <>
      <header
        className="border border-bottom rounded border-2 p-3 bg-primary"
        style={{ width: "100%" }}
      >
        <h1 className="text-center text-light">Add New Lead</h1>
      </header>
      <div>
        {status === "loading" && agentStatus === "loading" && <Spinners />}
        <form className="p-4">
          <div className="mb-3">
            <label htmlFor="name" className="mb-3">
              Lead Name:
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Lead's Name"
              name="name"
              value={leadForm.name}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, name: event.target.value }))
              }
            />
          </div>
          <div className="mb-3">
            <label htmlFor="source" className="mb-3">
              Lead Source:
            </label>
            <select
              className="form-select"
              name="source"
              value={leadForm.source}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, source: event.target.value }))
              }
            >
              <option value="Website">Website</option>
              <option value="Referral">Referrral</option>
              <option value="Cold Call">Cold Call</option>
              <option value="Advertisement">Advertisement</option>
              <option value="Email">Email</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="mb-3">
            <label htmlFor="agent" className="mb-3">
              Sales Agent:
            </label>
            <select
              className="form-select"
              name="agent"
              value={leadForm.salesAgent}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, salesAgent: event.target.value }))
              }
            >
              {agents.map(({ _id, name }) => (
                <option value={_id}>{name}</option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label htmlFor="status" className="mb-3">
              Lead Status:{" "}
            </label>
            <select
              className="form-select"
              name="status"
              value={leadForm.status}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, status: event.target.value }))
              }
            >
              {["New", "Contacted", "Qualified", "Proposal Sent", "Closed"].map(
                (stat) => (
                  <option value={stat}>{stat}</option>
                )
              )}
            </select>
          </div>
          <div className="mb-3">
            <label htmlFor="priority">Priority: </label>
            <select
              className="form-select"
              name="priority"
              value={leadForm.priority}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, priority: event.target.value }))
              }
            >
              {["High", "Medium", "Low"].map((prior) => (
                <option value={prior}>{prior}</option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label htmlFor="timeToClose" className="mb-3">
              Time to Close:{" "}
            </label>
            <input
              name="timeToClose"
              type="number"
              className="form-control"
              defaultValue={1}
              value={leadForm.timeToClose}
              onChange={(event) =>
                setForm((prev) => ({
                  ...prev,
                  timeToClose: event.target.value,
                }))
              }
            />
          </div>
          <div className="mb-3">
            <label htmlFor="tags">Tags:</label>
            {tags.map(({ _id, name }) => (
              <span className="m-3" key={_id}>
                <label htmlFor={name}>{name}</label>
                <input
                  type="checkbox"
                  className="mx-2"
                  value={_id}
                  checked={leadForm.tags.includes(_id)}
                  onChange={(event) => {
                    const { value, checked } = event.target;
                    setForm((prev) => ({
                      ...prev,
                      tags: checked
                        ? [...prev.tags, value]
                        : prev.tags.filter((val) => val !== value),
                    }));
                  }}
                />
              </span>
            ))}
          </div>
          <div className="d-flex justify-content-around">
            <button
              type="submit"
              className="btn btn-primary"
              onClick={(e) => {
                handleSubmit(e);
              }}
            >
              Submit
            </button>
            <Link
              className="btn btn-danger"
              to="/"
              onClick={() => {
                setForm({
                  name: "",
                  source: "",
                  salesAgent: "",
                  status: "",
                  tags: [],
                  timeToClose: 1,
                  priority: "",
                });
              }}
            >
              Close
            </Link>
          </div>
        </form>
      </div>
    </>
  );
};
export default AddLeads;
