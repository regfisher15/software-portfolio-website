import './Home.css';
import {
    FaTiktok,
    FaGithub,
    FaLinkedin,
    FaInstagram
} from "react-icons/fa";

const Home = () => {
    return (
        <section id="home">
            <div className="home-section">
                <div className="home-left">
                    <h1 className="home-name">
                        <span className="name-first">REGGIE</span>
                        <span className="name-last">FISHER JR.</span>
                    </h1>
                    <h2 className="home-role">Software Developer</h2>
                    <p className="home-description">Software Developer focused on modern web technologies, application development, and innovative solutions.</p>

                    <div className="social-media-row">
                        <a
                            className="social-media-links"
                            href="https://www.tiktok.com/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <FaTiktok />
                        </a>

                        <a
                            className="social-media-links"
                            href="https://github.com/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <FaGithub />
                        </a>

                        <a
                            className="social-media-links"
                            href="https://www.linkedin.com/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <FaLinkedin />
                        </a>

                        <a
                            className="social-media-links"
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            <FaInstagram />
                        </a>
                    </div>
                </div>

                <div className="home-right">
                    <img src="/computer-animation.svg" alt="computer animation" />
                </div>
            </div>
        </section>
    )
}

export default Home;