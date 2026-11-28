import './About.css';
import InfoCard from '../../components/InfoCard/InfoCard.jsx';
import {
  GraduationCap,
  School,
  Mail,
  MapPin,
} from "lucide-react";

const About = () => {
    return (
        <section id="about" className="about-page">
            <h1 className="about-title">About Me</h1>

            <div className="about-section">
                <div className="about-left">
                <div className="profile-pic">
                    <img src="reggie.jpg" alt="Profile" />
                </div>
                </div>

                <div className="about-right">
                <div className="right-content-container">
                    <h2>Hi, I'm Reggie</h2>

                    <p>
                        I'm a Software Developer passionate about building modern web applications and creating meaningful digital experiences. 
                        I enjoy solving problems, exploring new technologies, and turning ideas into practical solutions. I'm always looking for 
                        opportunities to grow my skills and take on new challenges.
                    </p>

                    <div className="info-fields">
                        <InfoCard
                            icon={GraduationCap}
                            title="Degree"
                            value="Computer Science"
                        />

                        <InfoCard
                            icon={School}
                            title="University"
                            value="University of Alabama"
                        />

                        <InfoCard
                            icon={Mail}
                            title="Email"
                            value="regfisher15@gmail.com"
                        />

                        <InfoCard
                            icon={MapPin}
                            title="Location"
                            value="United States"
                        />
                    </div>
                </div>
                </div>
            </div>
        </section>
    );
}

export default About;