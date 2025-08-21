import { useState, ChangeEvent } from 'react';

type FormState<T> = {
  values: T;
  handleChange: (event: ChangeEvent<HTMLInputElement>) => void;
  resetForm: () => void;
};

export const useForm = <T>(initialValues: T): FormState<T> => {
  const [values, setValues] = useState<T>(initialValues);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
  };

  const resetForm = () => setValues(initialValues);

  return { values, handleChange, resetForm };
};