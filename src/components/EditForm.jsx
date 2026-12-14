import { useState } from "react";

function EditForm({ entry, onEditMode, onEdit }) {
  const [date, setDate] = useState(entry.date);
  const [start, setStart] = useState(entry.start);
  const [end, setEnd] = useState(entry.end);
  const [category, setCategory] = useState(entry.category);
  const [memo, setMemo] = useState(entry.memo);
  return (
    <>
      <form>
        <label>
          날짜
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <br />
        <label>
          시작
          <input
            type="time"
            value={start}
            onChange={(e) => setStart(e.target.value)}
          />
        </label>
        <br />
        <label>
          종료
          <input
            type="time"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
          />
        </label>
        <br />
        <label>
          카테고리
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </label>
        <br />
        <label>
          메모
          <input value={memo} onChange={(e) => setMemo(e.target.value)} />
        </label>
        <br />
        <button
          type="submit"
          onClick={(e) => {
            e.preventDefault();
            onEdit(entry.id, {
              date,
              start,
              end,
              category,
              memo,
              editMode: false,
            });
          }}
        >
          확인
        </button>
        <button type="button" onClick={() => onEditMode(entry.id)}>
          취소
        </button>
      </form>
      <br />
      <br />
      <br />
    </>
  );
}

export default EditForm;
