export default function AuthCard({ title, subtitle, footer, children }) {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-12">
      <h1 className="text-4xl">{title}</h1>
      <p className="mt-2 mb-6 text-stone-600">{subtitle}</p>
      {children}
      <p className="mt-4 text-center text-sm">{footer}</p>
    </div>
  );
}
