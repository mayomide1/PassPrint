import { useState } from "react";
import "./App.css";

const App = () => {
  const [nextId, setNextId] = useState(2);
  const [entries, setEntries] = useState([{ id: 1, image: "", copies: "" }]);
  const [passports, setPassports] = useState([]);

  function updateEntry(id, field, value) {
    setEntries((prev) =>
      prev.map((entry) =>
        entry.id === id ? { ...entry, [field]: value } : entry,
      ),
    );
  }

  function addEntry() {
    setEntries((prev) => [...prev, { id: nextId, image: "", copies: "" }]);
    setNextId(nextId + 1);
  }

  function removeEntry(id) {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
  }

  function generatePassport() {
    const list = [];
    for (const { image, copies } of entries) {
      const count = Number(copies);
      if (!image || count <= 0) continue;
      for (let i = 0; i < count; i++) {
        list.push(image);
      }
    }
    setPassports(list);
  }

  return (
    <main className="page">
      <header className="header">
        <h1>Passport photos</h1>
        <p>Add each photo with the number of copies you need.</p>
      </header>

      <section className="form">
        {entries.map((entry, index) => (
          <div className="entry" key={entry.id}>
            <div className="entry-header">
              <span>Photo {index + 1}</span>
              {entries.length > 1 && (
                <button
                  type="button"
                  className="link-button"
                  onClick={() => removeEntry(entry.id)}
                >
                  Remove
                </button>
              )}
            </div>

            <div className="entry-fields">
              <div className="field field-grow">
                <label htmlFor={`image-${entry.id}`}>Upload photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    if (file)
                      updateEntry(entry.id, "image", URL.createObjectURL(file));
                  }}
                />
              </div>

              <div className="field field-copies">
                <label htmlFor={`copies-${entry.id}`}>Copies</label>
                <input
                  id={`copies-${entry.id}`}
                  type="number"
                  min="1"
                  value={entry.copies}
                  onChange={(e) =>
                    updateEntry(entry.id, "copies", e.target.value)
                  }
                  placeholder="4"
                />
              </div>
            </div>
          </div>
        ))}

        <button type="button" className="link-button add" onClick={addEntry}>
          + Add another photo
        </button>

        <button className="button" onClick={generatePassport}>
          Generate photos
        </button>
      </section>

      {passports.length > 0 && (
        <section className="results">
          <p className="results-note">
            {passports.length} {passports.length === 1 ? "photo" : "photos"} ·
            35 × 45 mm
          </p>
          <div className="passport-grid">
            {passports.map((passport, i) => (
              <div className="passport-frame" key={i}>
                <img src={passport} alt={`Passport photo ${i + 1}`} />
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default App;
