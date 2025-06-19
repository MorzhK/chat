import { ValidationError } from 'class-validator';

interface IError {
  type: string;
  messages: string[];
}

export const formatErrors = (errors: ValidationError[]) => {
  const updatedErros: IError[] = [];
  errors.forEach((e) => {
    if (e.constraints) {
      const error: IError = {
        type: e.property,
        messages: Object.values(e.constraints),
      };
      updatedErros.push(error);
    }
  });
  return updatedErros;
};