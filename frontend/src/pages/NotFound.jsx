import Container from "../components/layout/Container";
import Button from "../components/ui/Button";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <h1 className="text-4xl font-extrabold text-slate-900">Page not found</h1>
      <p className="mt-3 text-slate-600">
        The page you are looking for does not exist.
      </p>
      <div className="mt-8 flex justify-center">
        <Button as={Link} to="/">
          Back to home
        </Button>
      </div>
    </Container>
  );
}