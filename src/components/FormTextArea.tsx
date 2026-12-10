import { TextAreaType } from "@/types/types";

const FormTextArea = ({
  id,
  name,
  placeholder,
  ref,
  onBlur,
  onChange,
}: TextAreaType) => {
  return (
    <textarea
      id={id}
      name={name}
      placeholder={placeholder}
      ref={ref}
      onChange={onChange}
      onBlur={onBlur}
      className="placeholder:text-secondary-text text-secondary-text border px-3 py-6 w-full h-70"
    />
  );
};

export default FormTextArea;
