const NoteCard = ({ note }) => {
  return (
    <div style={{border:"1px solid #eee", borderRadius:12, padding:16}}>
      <h3 style={{margin:"0 0 8px"}}>{note.title}</h3>
      <p style={{margin:0, whiteSpace:"pre-wrap"}}>{note.content}</p>
    </div>
  );
};
export default NoteCard;