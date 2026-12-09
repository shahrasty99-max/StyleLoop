const styles = {
  primary: "bg-stone-900 text-white hover:bg-stone-700",
  outline: "border border-stone-900 hover:bg-stone-100",
  ghost: "hover:bg-stone-100",
};
export default function Button({ as: Tag = "button", variant = "primary", className = "", ...props }) {
  return <Tag className={`inline-flex min-h-11 items-center justify-center px-5 font-semibold ${styles[variant]} ${className}`} {...props} />;
}
