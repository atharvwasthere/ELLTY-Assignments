import { useState } from "react";
import "./PageSelector.css";

export default function PageSelector() {
  const pages = ["Page 1", "Page 2", "Page 3", "Page 4"];
  const [selected, setSelected] = useState(new Set());

  const toggle = (p) => {
    const s = new Set(selected);
    if (s.has(p)) s.delete(p);
    else s.add(p);
    setSelected(s);
  };

  const allSelected = selected.size === pages.length;
  const toggleAll = () => {
    if (allSelected) setSelected(new Set());
    else setSelected(new Set(pages));
  };

  return (
    <div className="ps-overlay">
      <div className="ps-card" role="dialog" >
        <label className="ps-row top-row">
          <div className="ps-text">All pages</div>

          <div className="ps-control">
            <input
              className="ps-hidden-checkbox"
              type="checkbox"
              checked={allSelected}
              onChange={toggleAll}
            />
            <span className="ps-box"  />
          </div>
        </label>

        <div className="ps-hr" />

        <div className="ps-list">
          {pages.map((p) => {
            const checked = selected.has(p);
            return (
              <label
                className={`ps-row ${checked ? "ps-row-checked" : ""}`}
                key={p}
              >
                <div className="ps-text">{p}</div>

                <div className="ps-control">
                  <input
                    className="ps-hidden-checkbox"
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(p)}
                  />
                  <span className="ps-box" />
                </div>
              </label>
            );
          })}
        </div>

        <div className="ps-hr thin-hr" />

        <button
          className="ps-done"
          onClick={() => {
            // for demo i am just alerting 
            alert("Selected: " + Array.from(selected).join(", "));
          }}
        >
          Done
        </button>
      </div>
    </div>
  );
}
