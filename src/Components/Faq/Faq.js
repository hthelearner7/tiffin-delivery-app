import { useState } from "react";
import { Container, Header, Accordion, Icon } from "semantic-ui-react";
function Faq() {
    const [activeIndex, setActiveIndex] = useState(null);

    const faqs = [
        {
            question: "What areas do you deliver to?",
            answer: "We currently deliver to most areas within the city. Please check our delivery zone map for specifics.",
        },

        {
            question: "What are the delivery timings?",
            answer: "We deliver during lunch (12 PM - 2 PM) and dinner (7 PM - 9 PM). Exact timings may vary slightly.",
        },
        {
            question: "Do you offer vegetarian options?",
            answer: "Yes, we offer a wide variety of vegetarian meals as well as non-vegetarian options.",
        },
        {
            question: "How do I cancel my subscription?",
            answer: "You can cancel your subscription through your account settings or by contacting our customer support.",
        },
    ];

    const handleClick = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section>
            <Container style={{ width: "100%" }}>
                <Header
                    as="h2"
                    textAlign="center"
                    style={{ marginBottom: "2em", color: "#1e5287" }}
                >
                    Frequently Asked Questions
                </Header>
                <Accordion
                    styled
                    style={{
                        width: "100%",
                        textAlign: "left",
                    }}
                >
                    {faqs.map((faq, index) => (
                        <div key={index}>
                            <Accordion.Title
                                active={activeIndex === index}
                                index={index}
                                onClick={() => handleClick(index)}
                                style={{
                                    fontSize: "1.5rem",
                                    color: "black",
                                }}
                            >
                                <Icon name="dropdown" />
                                {faq.question}
                            </Accordion.Title>
                            <Accordion.Content
                                style={{ fontSize: "1.2rem" }}
                                active={activeIndex === index}
                            >
                                <p>{faq.answer}</p>
                            </Accordion.Content>
                        </div>
                    ))}
                </Accordion>
            </Container>
        </section>
    );
}

export default Faq;
