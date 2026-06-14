import { useEffect } from "react";

export default function Toast({
  message,
  type,
  onClose,
}) {
  useEffect(() => {
    if (!message) return;

    const t = setTimeout(
      onClose,
      3000
    );

    return () => clearTimeout(t);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div
      className={`fixed top-4 right-4 px-4 py-2 rounded shadow text-white ${
        type === "error"
          ? "bg-red-500"
          : "bg-green-500"
      }`}
    >
      {message}
    </div>
  );
}