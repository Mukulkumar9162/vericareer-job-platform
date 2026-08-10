import React from "react";
import "./Input.css";
export default function Input({ label, ...props }) {
  return (
    <label className="ui-field">
      {label && <span>{label}</span>}
      <input {...props} />
    </label>
  );
}
