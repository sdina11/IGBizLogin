import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { Instagram } from "lucide-react";
import {
  User,
  BadgeDollarSign,
  ImageIcon,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"; // updated import

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const Profile = () => {
  const location = useLocation();
  const [profile, setProfile] = useState(null);
  const [media, setMedia] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const profileData = queryParams.get("profile");
    const mediaData = queryParams.get("media");

    if (profileData && mediaData) {
      setProfile(JSON.parse(decodeURIComponent(profileData)));
      setMedia(JSON.parse(decodeURIComponent(mediaData)));
    }
  }, [location.search]);

  const handlePageChange = (direction) => {
    const maxPage = Math.ceil(media.length / itemsPerPage);
    if (direction === "prev" && currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
    if (direction === "next" && currentPage < maxPage) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const paginatedMedia = media.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (!profile) return <div>Loading...</div>;

  return (
    <div className="page-wrapper">
      <div className="profile-container">
        {/* Top Navbar */}
        <nav className="navbar">
          <div className="header">
            <Instagram className="navbar-icon" />
            <h2 style={{ margin: "0px" }}>Instagram Business</h2>
          </div>
          <div className="navbar-right">
            <div className="profile-info" title="Username">
              <User size={16} /> {profile.username}
            </div>
            <div className="profile-info" title="Account Type">
              <BadgeDollarSign size={16} /> {profile.account_type}
            </div>
            <div className="profile-info" title="Media Count">
              <ImageIcon size={16} /> {profile.media_count}
            </div>
            <div className="profile-info" title="Followers Count">
              <Users size={16} /> {profile.followers_count || "N/A"}
            </div>
          </div>
        </nav>

        {/* Biography Section */}
        <div className="bio-banner">
          <p className="bio-text" style={{ margin: "5px" }}>
            {profile.biography || "No bio available"}
          </p>
        </div>
        <h2 className="media-heading">Media</h2>
        {/* Media Section */}
        {media.length > itemsPerPage && (
          <div className="pagination-controls top-right">
            <button
              onClick={() => handlePageChange("prev")}
              disabled={currentPage === 1}
              className="pagination-icon"
              title="Previous Page"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => handlePageChange("next")}
              disabled={currentPage === Math.ceil(media.length / itemsPerPage)}
              className="pagination-icon"
              title="Next Page"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
        <div className="media-grid">
          {paginatedMedia.map((item) => (
            <MediaCard key={item.id} media={item} />
          ))}
        </div>
      </div>
      <div>
        <footer className="footer">
          <p>© 2025 Instagram Business</p>
        </footer>
      </div>
    </div>
  );
};

const MediaCard = ({ media }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const fetchComments = async () => {
    try {
      const response = await axios.get(
        `${BACKEND_URL}/auth/instagram/media/${media.id}/comments`,
        {
          params: { access_token: media.access_token },
        }
      );
      setComments(response.data.comments || []);
    } catch (err) {
      console.error("Error fetching comments:", err);
      setComments([]);
      setError("Failed to load comments.");
    }
  };

  const postComment = async () => {
    try {
      await axios.post(
        `${BACKEND_URL}/auth/instagram/media/${media.id}/comments`,
        {
          access_token: media.access_token,
          message: newComment,
        }
      );
      setNewComment("");
      fetchComments();
      setSuccessMessage("Comment posted successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      console.error("Error posting comment:", err);
      setError("Failed to post comment.");
    }
  };

  useEffect(() => {
    if (media && media.id) {
      fetchComments();
    }
  }, [media.id]);

  return (
    <div className="media-card">
      <div className="media-preview">
        {media.media_type === "VIDEO" ? (
          <video
            controls
            className="media-content"
            src={media.media_url}
            poster={media.thumbnail_url || ""}
          >
            Your browser does not support the video tag.
          </video>
        ) : (
          <img
            src={media.media_url}
            alt={media.caption || "Instagram media"}
            className="media-content"
          />
        )}
      </div>
      <div className="media-footer">
        <div>
          <strong>Caption:</strong> {media.caption || "No caption"}
        </div>
        <div>
          <strong>Type:</strong> {media.media_type}
        </div>
        <div>
          <strong>Uploaded:</strong>{" "}
          {new Date(media.timestamp).toLocaleString()}
        </div>

        <div className="comments-section">
          <h4>Comments</h4>
          {comments.length === 0 ? (
            <div>No comments yet.</div>
          ) : (
            <ul>
              {comments.map((comment) => (
                <li key={comment.id}>{comment.text}</li>
              ))}
            </ul>
          )}
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
          />
          <button onClick={postComment}>Post Comment</button>
          {successMessage && <p className="success">{successMessage}</p>}
          {error && <p className="error">{error}</p>}
        </div>
      </div>
    </div>
  );
};

export default Profile;
