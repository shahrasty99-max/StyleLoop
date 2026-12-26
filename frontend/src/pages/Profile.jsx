import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { uploadProfilePicture } from "../api/auth";

const API_BASE_URL = "http://localhost:8000";

export default function Profile() {
  const { user, loading, refreshUser } = useContext(AuthContext);

  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!selectedFile) {
      setPreview(null);
      return;
    }

    const imageUrl = URL.createObjectURL(selectedFile);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [selectedFile]);

  async function handleUpload(e) {
    e.preventDefault();

    if (!selectedFile) {
      setError("Please select a profile picture.");
      return;
    }

    setUploading(true);
    setError("");
    setMessage("");

    try {
      await uploadProfilePicture(selectedFile);
      await refreshUser();

      setMessage("Profile picture uploaded successfully!");
      setSelectedFile(null);
    } catch (err) {
      setError(err.message || "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  if (loading) {
    return <p>Loading profile...</p>;
  }

  if (!user) {
    return <p>Please log in to view your profile.</p>;
  }

  const profileImage = user.profile_picture
    ? `${API_BASE_URL}${user.profile_picture}`
    : null;

  return (
    <main
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        padding: "24px",
      }}
    >
      <h1>My Profile</h1>

      <section
        style={{
          background: "#ffffff",
          padding: "30px",
          borderRadius: "16px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
        }}
      >
        <div style={{ textAlign: "center" }}>
          {preview || profileImage ? (
            <img
              src={preview || profileImage}
              alt="Profile"
              style={{
                width: "150px",
                height: "150px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid #ddd",
              }}
            />
          ) : (
            <div
              style={{
                width: "150px",
                height: "150px",
                borderRadius: "50%",
                background: "#eeeeee",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "auto",
              }}
            >
              No Image
            </div>
          )}

          <h2>{user.name}</h2>
          <p>{user.email}</p>
          <p>Role: {user.role}</p>
        </div>

        <hr style={{ margin: "25px 0" }} />

        <h3>Update Profile Picture</h3>

        <form onSubmit={handleUpload}>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => {
              setSelectedFile(e.target.files?.[0] || null);
              setError("");
              setMessage("");
            }}
          />

          <br />
          <br />

          <button
            type="submit"
            disabled={uploading}
            style={{
              padding: "12px 24px",
              background: "#111827",
              color: "#ffffff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            {uploading ? "Uploading..." : "Upload Picture"}
          </button>
        </form>

        {message && (
          <p style={{ color: "green", marginTop: "15px" }}>
            {message}
          </p>
        )}

        {error && (
          <p style={{ color: "red", marginTop: "15px" }}>
            {error}
          </p>
        )}

        <hr style={{ margin: "25px 0" }} />

        <h3>Account Information</h3>

        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone || "Not provided"}</p>
        <p><strong>Address:</strong> {user.address || "Not provided"}</p>
      </section>
    </main>
  );
}