export default function CardButton({ icon, title, desc, onClick, badge }) {
  return (
    <button className="cardBtn" onClick={onClick} type="button">
      <div className="cardIcon" aria-hidden>
        {icon}
      </div>
      <div className="cardText">
        <div className="cardTitleRow">
          <div className="cardTitle">{title}</div>
          {badge ? <span className="badge">{badge}</span> : null}
        </div>
        <div className="cardDesc">{desc}</div>
      </div>
    </button>
  );
}
