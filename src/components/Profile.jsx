import { FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoGameControllerB } from "react-icons/io";
import { Link } from "react-router-dom";

const socials = [
    {
        href: "https://github.com/eamonduffy",
        label: "GitHub",
        Icon: FaGithub,
        className: "social-git",
    },
    {
        href: "https://www.linkedin.com/in/john-eamon-duffy/",
        label: "LinkedIn",
        Icon: FaLinkedin,
        className: "social-link",
    },
    {
        href: "https://twitter.com/eamonduffy0",
        label: "X (Twitter)",
        Icon: FaXTwitter,
        className: "social-x",
    },
    {
        href: "https://www.youtube.com/channel/UC5fnHBrZ5io6hJwa_UiIOLw",
        label: "YouTube",
        Icon: FaYoutube,
        className: "social-you",
    },
];

export const Profile = () => {
    return (
        <header className="profile">
            <h1 className="my-name">
                <Link to="/" className="my-name-link">
                    John Eamon Duffy
                </Link>
            </h1>
            <nav className="social-links" aria-label="Social profiles">
                {socials.map(({ href, label, Icon, className }) => (
                    <a
                        key={href}
                        href={href}
                        aria-label={label}
                        title={label}
                        className={`social-icon ${className}`}
                    >
                        <Icon aria-hidden="true" />
                    </a>
                ))}
                <Link
                    to="/games"
                    aria-label="Kangaroo game"
                    title="Kangaroo game"
                    className="social-icon social-game"
                >
                    <IoLogoGameControllerB aria-hidden="true" />
                </Link>
            </nav>
        </header>
    );
};
