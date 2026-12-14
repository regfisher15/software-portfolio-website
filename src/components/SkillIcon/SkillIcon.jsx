import "./SkillIcon.css";

// Icons whose brand color is too dark for our background; these use the text color instead.
const UNCOLORED_ICONS = ["GitHub", "SQLAlchemy"];

const SkillIcon = ({ icon, name }) => {
  return (
    <div className="skill-icon-container">
      <i className={`${icon} ${UNCOLORED_ICONS.includes(name) ? "" : "colored"} skill-icon`}></i>
      <p>{name}</p>
    </div>
  );
};

export default SkillIcon;