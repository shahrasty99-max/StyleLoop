import Container from "../components/layout/Container";

const sections = [
  {
    title: "1. Using StyleLoop",
    text: "You must create an account with correct details to rent or buy clothes. Keep your password private. You are responsible for everything done through your account.",
  },
  {
    title: "2. Renting clothes",
    text: "Rented items must be returned by the date shown on your order. Late returns may have extra charges. Please look after the item and return it clean. You may be charged if an item is lost or damaged.",
  },
  {
    title: "3. Buying thrift clothes",
    text: "Thrift items are pre-loved and are described as honestly as possible. Please check the size, condition and photos before you buy. Return and refund rules are shown at checkout.",
  },
  {
    title: "4. Payments",
    text: "Prices are shown on each item. Payment must be completed before an order is confirmed. A rental deposit may be needed for some items.",
  },
  {
    title: "5. Reviews and chat",
    text: "Be polite and honest in reviews and live chat. Do not post spam, false information or offensive messages. We may remove content or accounts that break these rules.",
  },
  {
    title: "6. Your privacy",
    text: "We only collect the information we need to run your account and orders, such as your name, email and address. We do not sell your personal information.",
  },
  {
    title: "7. Changes to these terms",
    text: "We may update these terms from time to time. If you keep using StyleLoop after a change, it means you accept the new terms.",
  },
];

export default function Terms() {
  return (
    <section className="py-16 sm:py-20">
      <Container className="max-w-3xl">
        <h1 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          Terms and Conditions
        </h1>
        <p className="mt-3 text-center text-slate-600">
          Please read these terms before using StyleLoop.
        </p>
        <div className="mt-10 flex flex-col gap-6">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-lg font-semibold text-slate-900">
                {section.title}
              </h2>
              <p className="mt-2 text-slate-600">{section.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}