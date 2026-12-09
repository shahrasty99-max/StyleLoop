import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";
const features = [
  {
    title: "Browse and search",
    description: "Find clothes for men and women with search and filters.",
  },
  {
    title: "Rent or buy",
    description: "Rent an outfit for an event or thrift a piece to keep.",
  },
  {
    title: "Wishlist and orders",
    description: "Save favourites and track every rental and purchase.",
  },
  {
    title: "Reviews and chat",
    description: "Read ratings from others and get quick help from live chat.",
  },
];
export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          Everything your wardrobe needs
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          Affordable, sustainable fashion for every occasion, built to work well
          on a phone first.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              number={index + 1}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}