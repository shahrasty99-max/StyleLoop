import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function CallToAction() {
  return (
    <Container className="py-16 text-center">
      <h2 className="text-3xl">Ready to join the loop?</h2>
      <Button as={Link} to="/register" className="mt-6">Create an account</Button>
    </Container>
  );
}
