import "../App.css";
import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";
import { Profile } from "../components/Profile";

export const NoMatch = () => {
    return (
        <Container>
            <Profile />
            <main className="box">
                <h2 className="section-header">Page not found</h2>
                <p className="secondary-text">
                    There's nothing at this address.{" "}
                    <Link to="/" className="text-link">
                        Go back to the homepage
                    </Link>
                    .
                </p>
            </main>
        </Container>
    );
};
