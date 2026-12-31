import { useState } from "react";

export default function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);

  const setFieldValue = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFieldValue(name, type === "checkbox" ? checked : value);
  };

  const reset = () => {
    alert(JSON.stringify(values));
    setValues(initialValues);
  };

  console.log(values);
  return { values, setFieldValue, handleChange, reset };
}