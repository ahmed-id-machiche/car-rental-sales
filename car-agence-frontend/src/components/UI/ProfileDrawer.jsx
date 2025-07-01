import React, { useState } from "react";
import axiosClient from "../../Contextt/axiosClient";
import { useStateContext } from "../../Contextt/ContexteProvide";
import { useNavigate } from "react-router-dom";

function ProfileDrawer({ user }) {
  const { setUser } = useStateContext();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [firstname, setFirstName] = useState(user?.firstname || "");
  const [lastname, setLastName] = useState(user?.lastname || "");
  const [email, setEmail] = useState(user?.email || "");
  const [telephone, setTelephone] = useState(user?.telephone || "");
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "error", title = "Error occurred.") => {
    setToast({ message, type, title });
    setTimeout(() => setToast(null), 3000);
  };

  const updateProfile = () => {
    const payload = { firstname, lastname, email, telephone };
    axiosClient
      .put(`http://127.0.0.1:8000/api/users/${user.id}`, payload)
      .then(({ data }) => {
        showToast("We've updated your account for you.", "success", "Account updated.");
        setUser(data);
        navigate("/profile");
        setIsOpen(false);
      })
      .catch((error) => {
        showToast(error.response?.data?.message || "Update failed.");
      });
  };

  return (
    <>
      <button onClick={() => setIsOpen(true)} style={{ backgroundColor: "blue", color: "white", padding: "3.5px 14px", borderRadius: 4, border: "none", cursor: "pointer" }}>
        Edit Profile
      </button>

      {isOpen && (
        <div
          style={{
            position: "fixed",
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "flex-end",
            zIndex: 1000,
          }}
          onClick={() => setIsOpen(false)}
        >
          <div
            style={{
              backgroundColor: "white",
              width: "300px",
              padding: "20px",
              height: "100%",
              boxShadow: "-2px 0 8px rgba(0,0,0,0.2)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ borderBottom: "1px solid #ddd", paddingBottom: 10 }}>Modify your profile</h2>

            <div style={{ marginBottom: 15 }}>
              <label>Firstname</label>
              <input type="text" value={firstname} onChange={(e) => setFirstName(e.target.value)} style={{ width: "100%", padding: 6, marginTop: 4 }} />
            </div>

            <div style={{ marginBottom: 15 }}>
              <label>Lastname</label>
              <input type="text" value={lastname} onChange={(e) => setLastName(e.target.value)} style={{ width: "100%", padding: 6, marginTop: 4 }} />
            </div>

            <div style={{ marginBottom: 15 }}>
              <label>Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: "100%", padding: 6, marginTop: 4 }} />
            </div>

            <div style={{ marginBottom: 15 }}>
              <label>Phone number</label>
              <input type="tel" value={telephone} onChange={(e) => setTelephone(e.target.value)} style={{ width: "100%", padding: 6, marginTop: 4 }} />
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button onClick={() => setIsOpen(false)} style={{ padding: "8px 12px", borderRadius: 4, border: "1px solid #ccc", background: "white", cursor: "pointer" }}>
                Cancel
              </button>
              <button onClick={updateProfile} style={{ padding: "8px 12px", borderRadius: 4, border: "none", background: "blue", color: "white", cursor: "pointer" }}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div
          style={{
            position: "fixed",
            bottom: 20,
            right: 20,
            padding: "12px 20px",
            borderRadius: 8,
            backgroundColor: toast.type === "success" ? "#48bb78" : "#f56565",
            color: "white",
            boxShadow: "0 0 10px rgba(0,0,0,0.2)",
            zIndex: 1001,
          }}
        >
          <strong>{toast.title}</strong>
          <div>{toast.message}</div>
        </div>
      )}
    </>
  );
}

export default ProfileDrawer;
