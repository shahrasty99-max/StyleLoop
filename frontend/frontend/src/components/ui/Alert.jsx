export default function Alert({ children }) {
  return <p role="alert" className="border border-red-200 bg-red-50 p-3 text-red-700">{children}</p>;
}
