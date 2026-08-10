import React, { useEffect } from 'react';
import { FaCheckCircle, FaInfoCircle, FaTimes } from 'react-icons/fa';
import { useApp } from '../../../context/AppContext';
import './Toast.css';

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;
  return <ToastItem key={toast.id} toast={toast} />;
}

function ToastItem({ toast }) {
  const { notify } = useApp();
  useEffect(() => {
    const timer = setTimeout(() => notify(null), 3600);
    return () => clearTimeout(timer);
  }, [toast.id]);
  return (
    <div className={`toast toast-${toast.type}`} role="status">
      <span className="toast-icon">{toast.type === 'success' ? <FaCheckCircle/> : <FaInfoCircle/>}</span>
      <span>{toast.message}</span>
      <button onClick={() => notify(null)} aria-label="Close notification"><FaTimes/></button>
    </div>
  );
}
