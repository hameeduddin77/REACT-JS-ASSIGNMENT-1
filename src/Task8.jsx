import { useState } from "react";

function Task8() {
  const [role, setRole] = useState("");

  const checkAccess = () => {
    if (role === "admin" || role === "moderator") {
      return "Access Granted";
    } else {
      return "Access Denied";
    }
  };

  return (
    <div>
      <h2>Access Check</h2>
      
      <input
        type="text"
        placeholder="Enter role (admin/moderator)"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <h3>{checkAccess()}</h3>
    </div>
  );
}

export default Task8;