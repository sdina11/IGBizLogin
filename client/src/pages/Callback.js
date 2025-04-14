import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const BACKEND_URL =
  process.env.REACT_APP_BACKEND_URL || "http://localhost:5000";

const Callback = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleCallback = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get("code");

      if (code) {
        try {
          const response = await axios.post(
            `${BACKEND_URL}/auth/instagram/callback`,
            { code }
          );
          navigate("/profile");
        } catch (error) {
          console.error("Error during Instagram login:", error);
          navigate("/");
        }
      } else {
        console.error("No code found in the callback URL");
        navigate("/");
      }
    };

    handleCallback();
  }, [navigate]);

  return <div>Processing Instagram login...</div>;
};

export default Callback;
