import './Skills.css';
import SkillIcon from "../../components/SkillIcon/SkillIcon.jsx";

const Skills = () => {
    return (
        <section id="skills" className="skills-page">
            <h1 className="skills-title">Skills</h1>

            <div className="skills-content">
                <div className="skills-category">
                    <h2>Languages</h2>
                    <div className="skills-grid">
                        <SkillIcon icon="devicon-python-plain" name="Python" />
                        <SkillIcon icon="devicon-c-plain" name="C" />
                        <SkillIcon icon="devicon-cplusplus-plain" name="C++" />
                        <SkillIcon icon="devicon-azuresqldatabase-plain" name="SQL" />
                        <SkillIcon icon="devicon-javascript-plain" name="JavaScript" />
                        <SkillIcon icon="devicon-html5-plain" name="HTML5" />
                        <SkillIcon icon="devicon-css3-plain" name="CSS3" />
                    </div>
                </div>

                <div className="skills-category">
                    <h2>Frameworks & Libraries</h2>
                    <div className="skills-grid">
                        <SkillIcon icon="devicon-pandas-plain" name="Pandas" />
                        <SkillIcon icon="devicon-react-original" name="React" />
                        <SkillIcon icon="devicon-angular-plain" name="Angular" />
                        <SkillIcon icon="devicon-fastapi-plain" name="FastAPI" />
                        <SkillIcon icon="devicon-django-plain" name="Django" />
                        <SkillIcon icon="devicon-sqlalchemy-plain" name="SQLAlchemy" />
                        <SkillIcon icon="devicon-matplotlib-plain" name="Matplotlib" />
                    </div>
                </div>

                <div className="skills-category">
                    <h2>Databases & Storage</h2>
                    <div className="skills-grid">
                        <SkillIcon icon="devicon-sqlite-plain" name="SQLite" />
                        <SkillIcon icon="devicon-postgresql-plain" name="PostgreSQL" />
                        <SkillIcon icon="devicon-mongodb-plain" name="MongoDB" />
                        <SkillIcon icon="devicon-mysql-plain" name="MySQL" />
                        <SkillIcon icon="devicon-microsoftsqlserver-plain" name="Microsoft SQL Server" />
                        <SkillIcon icon="devicon-redis-plain" name="Redis" />
                    </div>
                </div>

                <div className="skills-category">
                    <h2>Tools & Platforms</h2>
                    <div className="skills-grid">
                        <SkillIcon icon="devicon-git-plain" name="Git" />
                        <SkillIcon icon="devicon-github-original" name="GitHub" />
                        <SkillIcon icon="devicon-vscode-plain" name="VS Code" />
                        <SkillIcon icon="devicon-docker-plain" name="Docker" />
                        <SkillIcon icon="devicon-podman-plain" name="Podman" />
                        <SkillIcon icon="devicon-bash-plain" name="Command Line" />
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Skills;