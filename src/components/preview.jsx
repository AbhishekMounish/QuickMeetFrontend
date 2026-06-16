import avtar from "../assets/avtar.jpg"
import {
Container,
Card,
Text,
Title,
SimpleGrid,
Avatar,
Group,
} from "@mantine/core";

const testimonials = [
{
name: "Sarah Johnson",
role: "Product Manager",
image: avtar,
review:
"QuickMeet transformed how our remote team collaborates. The AI meeting notes save us hours every week.",
},
{
name: "David Chen",
role: "Engineering Lead",
initials: "DC",
review:
"The video quality and collaboration features are outstanding. Everything just works flawlessly.",
},
{
name: "Emma Wilson",
role: "Startup Founder",
initials: "EW",
review:
"Simple, fast and reliable. We switched our entire company to QuickMeet and never looked back.",
},
];

export default function Testimonials() {
return ( <section className="py-15 bg-slate-50"> <Container size="xl"> <div className="text-center mb-20">
<Title
style={{
fontSize: "3.5rem",
fontWeight: 800,
}}
>
Loved by teams worldwide </Title>
      <Text size="lg" c="dimmed" mt={3}>
        Thousands of professionals trust QuickMeet every day.
      </Text>
    </div>

    <SimpleGrid cols={{ base: 1, md: 3 }} spacing="xl">
      {testimonials.map((item) => (
        <Card
          key={item.name}
          radius="xl"
          p="xl"
          shadow="md"
          className="hover:shadow-xl transition-all duration-300"
        >
          <Group mb="lg">
            <Avatar
            src={item.image}
              size={60}
              radius="xl"
              color="blue"
            >
            </Avatar>

            <div>
              <Text fw={700}>{item.name}</Text>

              <Text size="sm" c="dimmed">
                {item.role}
              </Text>
            </div>
          </Group>

          <Text size="lg" className="leading-8">
            "{item.review}"
          </Text>
        </Card>
      ))}
    </SimpleGrid>
  </Container>
</section>

);
}
