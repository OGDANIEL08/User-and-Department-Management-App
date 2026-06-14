export default function ConfirmDialog({
  open,
  title,
  message,
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center"
      onClick={onCancel}
    >
      <div
        className="bg-white p-5 rounded"
        onClick={(e) =>
          e.stopPropagation()
        }
      >
        <h2 className="font-bold mb-2">
          {title}
        </h2>

        <p className="mb-4">
          {message}
        </p>

        <div className="flex gap-2">
          <button onClick={onCancel}>
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="text-red-500"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}