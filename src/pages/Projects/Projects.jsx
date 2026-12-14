import "./Projects.css";
import ProjectCard from "../../components/ProjectCard/ProjectCard";
import SpotifyImage from "../../assets/spotify3.png";
import TVImage from "../../assets/tv-tracker4.png";
import WebglImage from "../../assets/webgl5.png";
import SnakeImage from "../../assets/snake-game.png";
import Tornado from "../../assets/tornado.png";

const Projects = () => {
    return (
        <section id="projects" className="projects-page">
            <h1 className="projects-title">Projects</h1>

            <div className="projects-grid">
                <ProjectCard 
                    image={Tornado}
                    title="Tornado Tracker"
                    description="A full-stack web app for tracking tornadoes in real time and exploring their history. It maps live weather alerts across the US alongside an interactive dashboard of 75 years of tornado data."
                    technologies={["Python", "JavaScript", "HTML", "CSS", "SQLAlchemy"]}
                    github="https://github.com/regfisher15/tornado-tracker"
                    liveDemo="https://tornado-tracker-production.up.railway.app/"
                />
                <ProjectCard
                    image={SpotifyImage}
                    title="Spotify Wrapped API"
                    description="A Spotify-powered web application that uses the Spotify Web API to let users explore their top tracks and artists across different time ranges."
                    technologies={["React", "JavaScript", "HTML", "CSS"]}
                    github="https://github.com/regfisher15/Spotify-Website"
                    liveDemo="https://vimeo.com/947463845?share=copy"
                />
                <ProjectCard
                    image={TVImage}
                    title="TV Tracker"
                    description="A TV tracking web application that lets users discover trending shows, explore personalized recommendations, and manage their watchlists and favorites. Users can also track watched shows, explore streaming availability, and organize their viewing experience."
                    technologies={["Python", "HTML", "CSS", "Django"]}
                    github="https://github.com/regfisher15/TV-Tracker"
                    liveDemo="https://tate-server.ddns.net/"
                />
                <ProjectCard
                    image={WebglImage}
                    title="WebGL 3D Projects"
                    description="Developed seven WebGL-based applications demonstrating 2D and 3D graphics rendering, object transformations, and interactive visual elements. This project explores the fundamentals of browser-based computer graphics."
                    technologies={["HTML", "JavaScript", "WebGL"]}
                    github="https://github.com/regfisher15/Computer-Graphics"
                    liveDemo="https://regfisher15.github.io/Computer-Graphics/"
                />
                {/* <ProjectCard
                    image={SnakeImage}
                    title="Snake Game"
                    description="A classic Snake game built with Python and Tkinter, featuring keyboard controls, dynamic scoring, randomly generated food, and collision detection. The project demonstrates object-oriented programming and GUI development in Python."
                    technologies={["Python", "Tkinter"]}
                    github="https://github.com/regfisher15/Snake-Game"
                    liveDemo="https://vimeo.com/1250739180?fl=tl&fe=ec"
                /> */}
            </div>
        </section>
    );
}

export default Projects;