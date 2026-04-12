import { useState } from "react";

function Task9() {
  const [marks, setMarks] = useState("");

  return (
    <div>
      <h2>Result Check</h2>

      <input
        type="number"
        placeholder="Enter Marks"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />

      <h3>
        {marks === ""
          ? "Enter Marks"
          : marks >= 50
          ? "Pass"
          : "Fail"}
      </h3>
    </div>
  );
}

export default Task9;