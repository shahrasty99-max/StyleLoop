import { useState } from "react";
import Input from "./Input";

export default function PasswordInput(props) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <Input {...props} type={show ? "text" : "password"} />
      <button type="button" className="mt-1 text-sm underline" onClick={() => setShow(!show)}>
        {show ? "Hide password" : "Show password"}
      </button>
    </div>
  );
}
