import { useEffect } from "react";
import { fetchLeads, fetchComments, deleteComments } from "./leadSlice";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import Spinners from "../../components/Spinners";
import { useNavigate } from "react-router-dom";
const Leads = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchLeads());
    dispatch(fetchComments(id));
  }, [dispatch]);
  const { status, leads, comments } = useSelector((state) => state.leads);
  const leadId = leads.find(({ _id }) => id === _id);
  return (
    <>
      <div>
        <header className="border border-bottom rounded border-2 p-3 bg-primary text-light">
          <h1 className="text-center">{leadId?.name}</h1>
        </header>
        {status === "loading" && comments && <Spinners />}
        <div className="row my-3">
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
              <div className="list-group">
                <h4 className="p-3 list-group-item">
                  <strong>Name: </strong> {leadId?.name}
                </h4>
                <h4 className="p-3 list-group-item">
                  <strong>Agent Name: </strong> {leadId?.salesAgent?.name}
                </h4>
                <h4 className="p-3 list-group-item">
                  <strong>Agent Email: </strong> {leadId?.salesAgent?.email}
                </h4>
                <h4 className="p-3 list-group-item">
                  <strong>Source: </strong> {leadId?.source}
                </h4>
                <h4 className="p-3 list-group-item">
                  <strong>Status: </strong> {leadId?.status}
                </h4>
                <h4 className="p-3 list-group-item">
                  <strong>Time to close: </strong> {leadId?.timeToClose}
                </h4>
                <h4 className="p-3 list-group-item">
                  <strong>Priority: </strong> {leadId?.priority}
                </h4>
              </div>
            </div>
            <div className="d-grid gap-2 py-3">
              <button
                className="btn btn-primary"
                onClick={() => {
                  navigate(`/addLeads/${leadId._id}`, { state: leadId });
                }}
              >
                Edit
              </button>
            </div>
            <div className="p-3 bg-body-tertiary border border-bottom">
              <h2 className="text-center">Comment Section</h2>
              {!comments && <Spinners />}
              {comments.length === 0 && (
                <h4 className="my-3 text-center">No comments yet</h4>
              )}
              {comments.map((comment) => (
                <div className="p-3 border">
                  <blockquote className="blockqoute">
                    "{comment.commentText}"
                  </blockquote>
                  <figcaption className="blockquote-footer">
                    {comment.author.name}
                  </figcaption>
                  <div className="row text-center">
                    <div className="col-md-6">
                      <Link
                        className="btn btn-primary mb-3"
                        state={comment}
                        to={`/addComments/${id}`}
                        onClick={() => {
                          navigate(`/addComments/${id}`);
                        }}
                      >
                        Edit
                      </Link>
                    </div>
                    <div className="col-md-6">
                      <Link
                        className="btn btn-danger"
                        onClick={() => dispatch(deleteComments(comment._id))}
                      >
                        Delete
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
              <div className="my-3 text-center bg-body-tertiary">
                <Link
                  className="mx-3 btn btn-primary text-center"
                  to={`/addComments/${id}`}
                  state={leadId}
                  onClick={() => {
                    navigate(`/addComments/${leadId._id}`);
                  }}
                >
                  Add Comments
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Leads;
