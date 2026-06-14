export default function TableActions({onEdit, onDelete}) {
  return (
    <div className="flex justify-end gap-2">
      <button
        onClick={onEdit}
        className="text-indigo-600"
      >
        Edit
      </button>

      <button
        onClick={onDelete}
        className="text-red-600"
      >
        Delete
      </button>
    </div>
  );
}