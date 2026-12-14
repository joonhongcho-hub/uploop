import { getDuration, formatDuration } from "../utils/time";
import EditForm from "./EditForm";

function EntryItem({ entry, onDelete, onEditMode, onEdit }) {
  const duration = getDuration(entry.start, entry.end);

  function handleDelete() {
    const isOk = window.confirm(
      `${entry.category} (${entry.start} ~ ${entry.end})를 삭제하시겠습니까?`,
    );
    if (!isOk) return;
    onDelete(entry.id);
  }

  if (entry.editMode === true) {
    return <EditForm entry={entry} onEditMode={onEditMode} onEdit={onEdit} />;
  } else {
    return (
      <li className="entry">
        <div className="entry-head">
          <span className="entry-category">{entry.category}</span>
          <span className="entry-time">
            {entry.start} ~ {entry.end} ({formatDuration(duration)})
          </span>
        </div>
        <p className="entry-memo">{entry.memo}</p>
        <button onClick={handleDelete} style={{ marginBottom: "3rem" }}>
          삭제
        </button>
        <button onClick={() => onEditMode(entry.id)}>수정</button>
      </li>
    );
  }
}

export default EntryItem;
