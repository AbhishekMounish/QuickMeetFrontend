import { Container, Group, Text } from "@mantine/core";

export default function Footer() {
  return (
    <footer className="py-10 bg-slate-950" 
    >
      <Container size="xl">

        <div className="flex flex-col items-center justify-center gap-4 text-center">

          <Text c="gray.5">
            © 2026 QuickMeet. All rights reserved.
          </Text>

          <Group justify="center">
            <a href="#" className="text-slate-400 hover:text-white transition">
              Features
            </a>

            <a href="#" className="text-slate-400 hover:text-white transition">
              Security
            </a>

            <a href="#" className="text-slate-400 hover:text-white transition">
              Contact
            </a>
          </Group>

        </div>

      </Container>
    </footer>
  );
}