import { useEffect, useState } from "react";
import axios from "axios";

export default function RandomUser() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadUser = async () => {
    try {
      setLoading(true);
      const response = await axios.get("https://randomuser.me/api/");
      setUser(response.data.results[0]);
    } catch (error) {
      console.error("Chyba pri načítaní používateľa:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <p style={{ fontSize: "20px" }}>🔄 Načítavam používateľa...</p>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: "350px",
        margin: "40px auto",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        textAlign: "center",
        background: "white"
      }}
    >
      <img
        src={user.picture.large}
        alt="user"
        style={{
          borderRadius: "50%",
          width: "150px",
          marginBottom: "15px",
          border: "4px solid #eee"
        }}
      />

      <h2 style={{ marginBottom: "10px" }}>
        {user.name.title} {user.name.first} {user.name.last}
      </h2>

      <p>
        <strong>Email:</strong>{" "}
        <a href={`mailto:${user.email}`}>{user.email}</a>
      </p>

      <p>
        <strong>Telefón:</strong>{" "}
        <a href={`tel:${user.phone}`}>{user.phone}</a>
      </p>

      <button
        onClick={loadUser}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          borderRadius: "8px",
          border: "none",
          background: "#0077ff",
          color: "white",
          transition: "0.2s"
        }}
      >
        🔁 Načítať ďalšieho
      </button>
    </div>
  );
}
