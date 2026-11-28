import "./SkillIcon.css";

const SkillIcon = ({ icon, name }) => {
  return (
    <div className="skill-icon-container">
      {/* <i className={`${icon} colored skill-icon`}></i> */}
      <i className={`${icon} ${name === "GitHub" ? "" : "colored"} skill-icon`}></i>
      <p>{name}</p>
    </div>
  );
};

export default SkillIcon;