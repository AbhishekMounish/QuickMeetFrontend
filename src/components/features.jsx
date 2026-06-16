import { Container, Grid, Title, Text, Button } from "@mantine/core";
import meetingImg from "../assets/meeting2.jpg";
import roomImg from "../assets/rooms.jpg";
import screenshare from  "../assets/screenshare.jpg";

export default function WhyQuickMeet() {
  return (
    <section className="py-8 bg-white">
      <Container size="xl">

        {/* Section Heading */}
        <div className="text-center mb-15">
          <h2 className="text-6xl font-extrabold tracking-tight text-slate-900">
            Features 
          </h2>

          <p className="text-xl text-slate-500 mt-1">
            Everything you need for modern collaboration.
          </p>
        </div>

        {/* screen share */}
        <Grid align="center" mb={50}>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Title
              style={{
                fontSize: "3rem",
                fontWeight: 800,
                lineHeight: 1.1,
              }}
            >
              Screen Sharing
            </Title>

            <Text size="lg" c="dimmed" mt="lg">
             Present your screen instantly during meetings. 
             Share presentations, code, documents, or any application 
             window in real time for smooth collaboration and seamless 
             communication.
            </Text>

            <Button mt="xl" radius="xl" size="md">
              Learn More
            </Button>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6 }}>
            <img
              src={screenshare}
              alt="AI Notes"
              className="
                w-full
                rounded-3xl
                shadow-xl
                object-cover
              "
            />
          </Grid.Col>
        </Grid>

        {/* Meetings */}
        <Grid align="center" mb={50}>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <img
              src={meetingImg}
              alt="Meetings"
              className="
                w-full
                rounded-3xl
                shadow-xl
                object-cover
              "
            />
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6 }}>
            <Title
              style={{
                fontSize: "3rem",
                fontWeight: 800,
                lineHeight: 1.1,
              }}
            >
              HD Video Meetings
            </Title>

            <Text size="lg" c="dimmed" mt="lg">
              Crystal clear audio and video quality,
              built for teams of every size.
            </Text>

            <Button mt="xl" radius="xl" size="md">
              Explore Meetings
            </Button>
          </Grid.Col>
        </Grid>

        {/* Secure Rooms */}
        <Grid align="center">
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Title
              style={{
                fontSize: "3rem",
                fontWeight: 800,
                lineHeight: 1.1,
              }}
            >
              Secure Meeting Rooms
            </Title>

            <Text size="lg" c="dimmed" mt="lg">
              Enterprise-grade security, protected access,
              waiting rooms and encrypted communication.
            </Text>

            <Button mt="xl" radius="xl" size="md">
              Security First
            </Button>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6 }}>
            <img
              src={roomImg}
              alt="Rooms"
              className="
                w-full
                rounded-3xl
                shadow-xl
                object-cover
              "
            />
          </Grid.Col>
        </Grid>

      </Container>
    </section>
  );
}