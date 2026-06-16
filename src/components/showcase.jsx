import meetingImg from "../assets/meeting.jpg"
import meetingImg2 from "../assets/meeting2.jpg"
import rooms from "../assets/rooms.jpg"
import chats from "../assets/chat.jpg"
import screen from  "../assets/screen.jpg"

import {
  Container,
  Title,
  Text,
  Card,
  SimpleGrid,
} from "@mantine/core";

const showcaseItems = [
  {
    title: "Meetings",
    desc: "Crystal clear HD video meetings.",
    image:meetingImg
  },
  {
    title: "Team Chat",
    desc: "Stay connected with your team.",
    image:chats
  },
  {
    title: "Collaborate Beyond Video Calls",
    desc: "Share your screen effortlessly and collaborate in real time.",
    image:screen
  },
  {
    title: "Collaboration",
    desc: "Work together in real time.",
    image:rooms
  },
];

export default function Showcase() {
  return (
    <section className="bg-[#F8FAFC] py-8">
      <Container size="xl">

        <div className="text-center  mb-10">
    <Title
  ta="center"
  className="
    text-6xl
    font-extrabold
    tracking-tight
    text-slate-900
  "
>
  Meet. Chat. Collaborate.
</Title>

          <Text
            size="lg"
            c="dimmed"
          >
           All in one place.
          </Text>
        </div>

        <SimpleGrid cols={{ base: 1, md: 2, lg: 4 }} spacing="xl">

          {showcaseItems.map((item) => (
            <Card
              key={item.title}
              radius="xl"
              padding={0}
              className="
              overflow-hidden
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-2xl
              "
            >
              <div className="relative h-96">

                <img
                  src={item.image}
                  alt={item.title}
                  className="
                  w-full
                  h-full
                  object-cover
                  "
                />

                <div
                  className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/80
                  via-black/20
                  to-transparent
                  "
                />

                <div className="absolute bottom-5 left-5 right-5">

                  <h3 className="text-white text-2xl font-bold">
                    {item.title}
                  </h3>

                  <p className="text-white/80 mt-2">
                    {item.desc}
                  </p>

                </div>

              </div>
            </Card>
          ))}

        </SimpleGrid>

      </Container>
    </section>
  );
}