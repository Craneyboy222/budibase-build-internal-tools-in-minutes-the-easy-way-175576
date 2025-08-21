import { useState, useEffect } from 'react';

type ValidationResult = {
  isValid: boolean;
  errors: string[];
};

type ValidationFn<T> = (values: T) => ValidationResult;

export const useValidation = <T>(values: T, validate: ValidationFn<T>) => {
  const [validationResult, setValidationResult] = useState<ValidationResult>({
    isValid: true,
    errors: [],
  });

  useEffect(() => {
    const result = validate(values);
    setValidationResult(result);
  }, [values, validate]);

  return validationResult;
};