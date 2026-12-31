export type Lesson = { title: string; rocket: string; security: string };

export const lessons: Lesson[] = [
  {
    title: "Set the limits before the day",
    rocket: "Over 475 g on the E16-4, JD-1 doesn't fly. That is already written down, and no part has been printed.",
    security: "Agree on the rollback trigger before the change window opens, while nobody is tired or in a hurry.",
  },
  {
    title: "Find the part that can't fail",
    rocket: "If the shock cord knot lets go, a one-pound rocket comes down without a parachute. It gets tied, glued, collared and pulled hard, twice.",
    security: "Find the control everything else depends on, such as the backup you would restore from, and test that one by using it.",
  },
  {
    title: "A small change is still a change",
    rocket: "Switching from the F15-4 to the E16-4 takes off 22 g and moves the balance point about 12 mm. The rocket gets weighed and balanced again.",
    security: "A new firmware version or firewall rule means checking the system again, even when the change request says low risk.",
  },
  {
    title: "Keep the key in your pocket",
    rocket: "The launch controller can't fire without its safety key. With the key in my pocket the pad is dead, whatever button gets pressed.",
    security: "A physical interlock still holds when a person or a program makes a mistake. Equipment that moves should have one.",
  },
  {
    title: "Measure what you were given",
    rocket: "Tubes vary by brand. I'll measure mine with calipers before printing anything that has to fit inside them.",
    security: "Check what a supplier shipped, not what the data sheet says. Hashes, versions and configs all count.",
  },
  {
    title: "Look it over after it works",
    rocket: "After every good flight, check the fins, tail, cap and cord for cracks before it goes up again.",
    security: "Review the change that went fine. That is where you find the near miss.",
  },
  {
    title: "Know what a rule costs someone",
    rocket: "Weighing and balancing before every motor change is my own rule, and I'm the one who has to stop and do it.",
    security: "Before I add a step to someone's day, I want to have watched them work. A control people can live with is one they will keep.",
  },
];
