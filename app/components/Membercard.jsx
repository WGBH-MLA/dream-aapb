import { useState } from "react";

export default function MemberCard({ imgSrc, imgAlt, name, bio }) {
  const [open, setOpen] = useState(false);
  const bioId = `bio-${name.replace(/\W+/g, "-").toLowerCase()}`;

  return (
    <div className={`member-card ${open ? "is-open" : ""}`}>
      <div className="member-header">
        <img className="img-circle" src={imgSrc} alt={imgAlt} />
        <h3>{name}</h3>
        <button
          className="expand-btn"
          aria-expanded={open}
          aria-controls={bioId}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close bio" : "Read bio"}
        </button>
      </div>

      {open && (
        <div className="member-bio" id={bioId}>
          {typeof bio === "string" ? <p>{bio}</p> : bio}
        </div>
      )}
    </div>
  );
}