import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <Container className="py-24 text-center">
      <h1 className="text-5xl md:text-7xl">Wear it. Love it. Pass it on.</h1>
      <p className="mt-4 text-lg text-stone-600">Rent the moment or make it yours, for men and women.</p>
      <Button as={Link} to="/register" className="mt-8">Get started</Button>
    </Container>
  );
}
