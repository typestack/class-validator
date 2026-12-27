import { ValidationArguments } from './ValidationArguments';

/**
 * Convert the constraint to a string to be shown in an error
 */
export function constraintToString(constraint: unknown): string {
  if (Array.isArray(constraint)) {
    return constraint.join(', ');
  }

  if (typeof constraint === 'symbol') {
    constraint = constraint.description;
  }

  return `${constraint}`;
}

export class ValidationUtils {
  static replaceMessageSpecialTokens(
    message: string | ((args: ValidationArguments) => string),
    validationArguments: ValidationArguments
  ): string {
    let messageString: string;
    if (message instanceof Function) {
      messageString = (message as (args: ValidationArguments) => string)(validationArguments);
    } else if (typeof message === 'string') {
      messageString = message;
    }

    if (messageString === undefined || messageString === null || messageString === "") return messageString;
    const constraints = Array.isArray(validationArguments.constraints) ? validationArguments.constraints : [];
    return messageString.replace(/\$(constraint(\d+)|property|target|value)/g, (match, _token, index) => {
      if (index !== undefined) {
        const constraint = constraints[Number(index) - 1];
        return constraint === undefined ? match : constraintToString(constraint);
      }
      if (match === "$property") return validationArguments.property;
      if (match === "$target") return validationArguments.targetName;
      const value = validationArguments.value;
      return value !== undefined && value !== null && ["string", "boolean", "number"].includes(typeof value) ? String(value) : match;
    });
  }
}
