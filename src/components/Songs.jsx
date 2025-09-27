import { useState } from "react";

export default function Songs() {
  const [song, setSong] = useState("");
  const [response, setResponse] = useState("");

  const handleCreate = () => setResponse(`Created song: ${song}`);
  const handleRead = () => setResponse("Retrieved all songs");
  const handleUpdate = () => setResponse(`Updated song: ${song}`);
  const handleDelete = () => setResponse(`Deleted song: ${song}`);

  return (
    <div>
      <h2>Songs</h2>
      <input
        type="text"
        placeholder="Enter song name"
        value={song}
        onChange={(e) => setSong(e.target.value)}
      />
      <div>
        <button onClick={handleCreate}>Create</button>
        <button onClick={handleRead}>Read</button>
        <button onClick={handleUpdate}>Update</button>
        <button onClick={handleDelete}>Delete</button>
      </div>
      <div>
        <strong>Response:</strong> {response}
      </div>
    </div>
  );
}
