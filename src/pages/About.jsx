import "../App.css";
import React from "react";
import { Skills } from "../components/Skills";
import { Profile } from "../components/Profile";
import { Row, Container, Col } from "react-bootstrap";

export const About = () => {
    return (
        <Container>
            <Profile />
            <main className="box">
                <Row className="gy-4 gx-5">
                    <Col md={5} sm={12}>
                        <section>
                            <h2 className="section-header">About Me</h2>
                            <p className="secondary-text">
                                Hey there! I'm Eamon, a Software Engineer based
                                in the Seattle area. I specialize in building
                                large-scale applications with multiple
                                microservices, while also managing cloud and
                                on-premise infrastructure.
                            </p>
                            <p className="secondary-text">
                                When it comes to my interests, I love climbing,
                                both indoors and outdoors, and I'm currently
                                learning trad climbing. I'm also passionate
                                about adventure games and game development for
                                tabletop and using Unreal Engine, where I bring
                                my creative visions to life in the digital
                                world.
                            </p>
                        </section>
                    </Col>
                    <Col md={7} sm={12}>
                        <Skills />
                    </Col>
                </Row>
            </main>
        </Container>
    );
};
