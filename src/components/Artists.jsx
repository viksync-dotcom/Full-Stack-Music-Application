import { useState } from "react";

export default function Artists() {
  const [artist, setArtist] = useState("");
  const [response, setResponse] = useState("");

  const handleCreate = () => setResponse(`Created artist: ${artist}`);
  const handleRead = () => setResponse("Retrieved all artists");
  const handleUpdate = () => setResponse(`Updated artist: ${artist}`);
  const handleDelete = () => setResponse(`Deleted artist: ${artist}`);

  return (
    <div>
      <h2>Artists</h2>
      <input
        type="text"
        placeholder="Enter artist name"
        value={artist}
        onChange={(e) => setArtist(e.target.value)}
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
