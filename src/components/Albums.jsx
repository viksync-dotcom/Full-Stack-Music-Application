import { useState } from "react";

export default function Albums() {
  const [album, setAlbums] = useState("");
  const [response, setResponse] = useState("");

  const handleCreate = () => setResponse(`Created album: ${album}`);
  const handleRead = () => setResponse("Retrieved all albums");
  const handleUpdate = () => setResponse(`Updated album: ${album}`);
  const handleDelete = () => setResponse(`Deleted album: ${album}`);

  return (
    <div>
      <h2>Albums</h2>
      <input
        type="text"
        placeholder="Enter album name"
        value={album}
        onChange={(e) => setAlbum(e.target.value)}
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
