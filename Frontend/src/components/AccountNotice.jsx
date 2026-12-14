import { Link } from "react-router-dom";

export default function AccountNotice() {
  return (
    <p role="status" className="my-3 text-center text-sm text-slate-600">
      Account services are offline.{" "}
      <Link className="block font-medium text-blue-700 underline" to="/preview">Preview the citizen homepage</Link>
    </p>
  );
}
