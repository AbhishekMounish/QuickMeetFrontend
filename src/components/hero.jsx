import { Container, Title, Text, Button, Group, Badge } from "@mantine/core";
import  { IconRocket } from "@tabler/icons-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      className="
      min-h-[85vh]
      flex
      items-center
      justify-center
      text-center
      bg-gradient-to-b
      from-[#07142f]
      via-[#102a68]
      to-[#5b6ee1]
      px-6
      "
    >
      <Container size="lg">

        <Badge
          size="xl"
          radius="xl"
          variant="filled"
          color="indigo"
          mt={40}
          mb={30}
        >
          Introducing QuickMeet
        </Badge>

        <Title
          className="
          text-white
          text-6xl
          md:text-8xl
          font-extrabold
          leading-tight
          "
        >
          Meet Better.
          Work Faster.
        </Title>

        <Text
          size="xl"
          mt={30}
          maw={850}
          mx="auto"
          c="rgba(255,255,255,0.85)"
        >
          Secure video meetings, messaging, screen sharing and collaboration
          built for modern teams.
        </Text>

        <Group justify="center" mt={50}>
          <Link to={'/home'}>
          
          <Button
            size="xl"
            radius="xl"
            color="#00053d"
          >
            Start Meeting
          </Button>
          </Link>
           
           <Link to={'/home'}>
          <Button
            size="xl"
            radius="xl"
            variant="white"
            color="dark"
          >
            Join Meeting
          </Button>
          </Link>
        </Group>

      </Container>

      
    </section>
  );
}