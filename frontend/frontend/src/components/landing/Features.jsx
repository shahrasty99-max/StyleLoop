import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";
const features = [
  {
    title: "Rent outfits",
    description: "Wear occasion outfits without paying full price.",
  },
  {
    title: "Thrift finds",
    description: "Buy pre-loved clothes at lower prices.",
  },
  {
    title: "Secure login",
    description: "Hashed passwords and protected cookies keep accounts safe.",
  },
  {
    title: "Less waste",
    description: "Keep clothes in use for longer.",
  },
];
export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          Why StyleLoop
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          Affordable, sustainable fashion in one place.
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