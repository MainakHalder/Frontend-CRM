import { useState, useEffect } from "react";
import { addComments, updateComments, fetchLeads } from "./leadSlice";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { fetchAgents } from "../agents/salesAgentSlice";
import Spinners from "../../components/Spinners";

const AddComments = () => {
  const dispatch = useDispatch();
  const [commentForm, setCommentForm] = useState({
    lead: "",
    author: "",
    commentText: "",
  });
  const location = useLocation();
  const navigate = useNavigate();
  const { leadId } = useParams();
  console.log("test", location.state);
  useEffect(() => {
    if (location.state.commentText) {
      setCommentForm({
        lead: location.state.lead._id,
        author: location.state.author._id,
        commentText: location.state.commentText || "",
      });
    } else {
      setCommentForm({
        lead: location.state._id,
        author: location.state.salesAgent._id,
        commentText: "",
      });
    }
    dispatch(fetchAgents());
    dispatch(fetchLeads());
  }, [leadId, dispatch]);
  const { status, leads, error } = useSelector((state) => state.leads);
  const {
    status: agentStatus,
    agents,
    error: agentError,
  } = useSelector((state) => state.agents);
  const [showMsg, setShowMsg] = useState("");
  const submitHandler = (e) => {
    e.preventDefault();
    if (!leads.find(({ _id }) => _id == commentForm.lead)) {
      setShowMsg("Lead doesnot exist.");
    }
    if (!agents.find(({ _id }) => _id == commentForm.author)) {
      setShowMsg("Author doesnot exist.");
    }
    if (!commentForm.commentText) {
      setShowMsg("Please provide a comment.");
    }
    if (location.state.commentText) {
      dispatch(
        updateComments({ commentId: leadId, updatedComment: commentForm })
      );
      setShowMsg("");
      navigate(`/leads/${leadId}`);
    } else {
      if (commentForm.lead && commentForm.author && commentForm.commentText) {
        console.log("submit", commentForm, leadId);
        dispatch(
          addComments({ commentId: leadId, updatedComment: commentForm })
        );
        setShowMsg("");
        setCommentForm({ lead: "", author: "", commentText: "" });
        navigate(`/leads/${leadId}`);
      }
    }
  };
  return (
    <>
      <header
        className="border border-bottom rounded border-2 p-3 bg-primary"
        style={{ width: "100%" }}
      >
        <h1 className="text-center text-light">Add New Comments</h1>
      </header>
      {(status === "loading" || agentStatus === "loading") && <Spinners />}
      {showMsg && (
        <div className="my-3 p-3 text-danger bg-body-tertriary">{showMsg}</div>
      )}
      <div className="my-3 mx-3 bg-body-tertiary">
        <div className="mb-3 p-3">
          <label className="mb-3" htmlFor="lead">
            <strong className="fs-5">Lead: </strong>
          </label>
          <input
            type="text"
            name="lead"
            className="form-control"
            placeholder="Lead's Id"
            value={commentForm.lead}
            onChange={(event) =>
              setCommentForm((prev) => ({ ...prev, lead: event.target.value }))
            }
          />
        </div>
        <div className="mb-3 p-3">
          <label className="mb-3">
            <strong className="fs-5" htmlFor="author">
              Author:{" "}
            </strong>
          </label>
          <input
            type="text"
            name="author"
            className="form-control"
            placeholder="Author Id"
            value={commentForm.author}
            onChange={(event) =>
              setCommentForm((prev) => ({
                ...prev,
                author: event.target.value,
              }))
            }
          />
        </div>
        <div className="mb-3 p-3">
          <label className="mb-3">
            <strong className="fs-5" htmlFor="comment">
              Comment Text:
            </strong>
          </label>
          <input
            type="text"
            name="comment"
            className="form-control"
            placeholder="Comment"
            value={commentForm.commentText}
            onChange={(event) =>
              setCommentForm((prev) => ({
                ...prev,
                commentText: event.target.value,
              }))
            }
          />
        </div>
        <button
          className="btn btn-primary mx-3"
          onClick={(event) => submitHandler(event)}
        >
          Submit
        </button>
        <Link
          className="btn btn-danger mx-3"
          to={`/leads/${leadId}`}
          onClick={() => {
            setCommentForm({ lead: "", author: "", commentText: "" });
          }}
        >
          Close
        </Link>
      </div>
    </>
  );
};
export default AddComments;
