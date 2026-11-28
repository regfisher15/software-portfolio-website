import "./Contact.css";
import { Mail, Phone } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
// import { SiGithub, SiLinkedinIn } from "react-icons/si";

const Contact = () => {
    return (
        <section id="contact" className="contact-page">
            <h1 className="contact-title">Get in Touch</h1>

            <p className="contact-description">
                Feel free to reach out!
            </p>

            <div className="contact-links">
                <a href="mailto:regfisher15@gmail.com" className="contact-link">
                    <Mail />
                    <span>regfisher15@gmail.com</span>
                </a>

                <a href="tel:+13345310263" className="contact-link">
                    <Phone />
                    <span>(334) 531-0263</span>
                </a>

                <a
                    href="https://www.linkedin.com/in/reggie-fisher-jr-410520256"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-link"
                    >
                    <FaLinkedin />
                    <span>LinkedIn</span>
                </a>
            </div>
        </section>
    );
}

export default Contact;