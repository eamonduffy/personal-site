import "../App.css";
import { FaJava, FaReact, FaGuitar } from "react-icons/fa";
import { SiUnrealengine, SiRiotgames } from "react-icons/si";
import { GiMountainClimbing } from "react-icons/gi";

// Skills with a `startYear` show years of experience, recalculated from the
// current date every time the page loads. Skills with a `value` show it as-is.
const skills = [
    {
        name: "Front-End Development",
        Icon: FaReact,
        startYear: 2017,
        level: 100,
    },
    {
        name: "Back-End Development",
        Icon: FaJava,
        startYear: 2018,
        level: 80,
    },
    {
        name: "League of Legends",
        Icon: SiRiotgames,
        value: "Diamond",
        level: 60,
    },
    {
        name: "Climbing",
        Icon: GiMountainClimbing,
        value: "V7 / 5.12a",
        level: 45,
    },
    {
        name: "Guitar",
        Icon: FaGuitar,
        startYear: 2018,
        level: 35,
    },
    {
        name: "Unreal Engine",
        Icon: SiUnrealengine,
        startYear: 2022,
        level: 30,
    },
];

export const formatYears = (startYear, currentYear) => {
    const years = Math.max(1, currentYear - startYear);
    return `${years} ${years === 1 ? "year" : "years"}`;
};

export const Skills = () => {
    const currentYear = new Date().getFullYear();

    return (
        <section>
            <h2 className="section-header">Skills</h2>
            <ul className="skills">
                {skills.map(({ name, Icon, startYear, value, level }) => (
                    <li className="skill" key={name}>
                        <div className="skill-label">
                            <span className="skill-name">
                                <Icon aria-hidden="true" /> {name}
                            </span>
                            <span className="skill-value">
                                {startYear
                                    ? formatYears(startYear, currentYear)
                                    : value}
                            </span>
                        </div>
                        <div className="skill-bar" aria-hidden="true">
                            <div
                                className="skill-per"
                                style={{ width: `${level}%` }}
                            />
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
};
