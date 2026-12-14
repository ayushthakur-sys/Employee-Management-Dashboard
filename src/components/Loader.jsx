import React from "react";
export default function Loader() {
  return (
    <div className="loading-state">
      <span className="spinner" />
      <span>Loading your team…</span>
    </div>
  );
}
