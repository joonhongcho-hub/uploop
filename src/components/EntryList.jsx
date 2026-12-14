import EntryItem from "./EntryItem";

function EntryList({ entries, onDelete, onEditMode, onEdit }) {
  return (
    <ul>
      {entries.map((entry) => (
        <EntryItem
          key={entry.id}
          entry={entry}
          onDelete={onDelete}
          onEditMode={onEditMode}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

export default EntryList;
