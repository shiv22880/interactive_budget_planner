import { useState } from "react";
import BudgetForm from "../components/BudgetForm.jsx";

export default function BudgetPage() {
  const [status, setStatus] = useState("");

  return (
    <div className="space-y-4">
      <BudgetForm onSave={() => setStatus("Budget updated")} />
      {status && <p className="text-green-600 text-sm">{status}</p>}
    </div>
  );
}

