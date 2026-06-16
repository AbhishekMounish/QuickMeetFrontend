import { Container, Title, Text, Button } from "@mantine/core";
import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="py-15" style={{
    background:
      "linear-gradient(346deg, #00053d 40.29%, #000111 101.94%)",
  }}>
      <Container size="md">

        <div className="text-center">

          <Title
            c="white"
            style={{
              fontSize: "4rem",
              fontWeight: 800,
              lineHeight: 1.1,
            }}
          >
            Ready to transform
            <br />
            your meetings?
          </Title>

          <Text
            c="rgba(255,255,255,0.75)"
            size="xl"
            mt="xl"
          >
            Join thousands of teams already using QuickMeet.
          </Text>
            
          <Link to={'/home'}>
          <Button
            size="xl"
            radius="xl"
            mt="xl"
            color="blue"
          >
            Get Started Free
          </Button>
          </Link>

        </div>

      </Container>
    </section>
  );
}