import { PrismaClient, ConferencingProvider } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const member = await prisma.user.upsert({
    where: { email: "demo@meetup.local" },
    update: {},
    create: { email: "demo@meetup.local", name: "Demo Host", timezone: "America/New_York" }
  });

  await prisma.meetingType.upsert({
    where: { userId_slug: { userId: member.id, slug: "intro-30" } },
    update: {},
    create: {
      userId: member.id,
      slug: "intro-30",
      title: "Intro Call",
      durationMinutes: 30,
      conferencingProvider: ConferencingProvider.MEET,
      minNoticeMinutes: 60,
      bookingWindowDays: 45
    }
  });
}

main().finally(() => prisma.$disconnect());
