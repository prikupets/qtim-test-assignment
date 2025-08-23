import { createZodDto } from '@anatine/zod-nestjs';
import z from 'zod';
import { isPersonName } from '../../../shared/validation/name-refinements';

/**
 * NOTE(ТЗ): ТЗ не задаёт рынок и аудиторию.
 * Для упрощения принимаем легенду: продукт ориентирован на пользователей из РФ, но правовых ограничений на имя нет.
 * Для удобства уходим именно из вайтлиста, соблюдающего основные требования из "Перечня допустимых символов в ФИО"
 * от ФНС РФ, разрешая некоторые дополнительные символы и сочетания, допустимые в рамках предполагаемого продукта.
 * При уточнении предполагаемой аудитории и отрасли правила валидации ФИО должны быть пересмотрены.
 */
export class RegisterRequest extends createZodDto(
  z.strictObject({
    email: z
      .string()
      .email()
      .max(320)
      .refine((email) => !email.includes('+'), 'Не должно содержать знак "+"')
      .describe('Должно быть уникальным и не содержать знак "+"'),
    password: z
      .string()
      .min(8)
      .max(32)
      .refine((val) => /[A-Za-z]/.test(val), 'Пароль должен содержать хотя бы одну латинскую букву')
      .refine((val) => /\d/.test(val), 'Пароль должен содержать хотя бы одну цифру')
      .refine(
        (val) => /[ -~]/.test(val),
        'Пароль может содержать только латинские буквы, цифры, специальные символы и пробел',
      )
      .describe('Пароль должен содержать хотя бы одну латинскую букву, цифру и специальный символ'),
    firstName: z.string().nonempty().max(255).refine(isPersonName.validate, isPersonName.message),
    lastName: z.string().nonempty().max(255).refine(isPersonName.validate, isPersonName.message),
    middleName: z
      .string()
      .max(255)
      .refine((val) => (!val ? true : isPersonName.validate(val)), isPersonName.message)
      .describe(isPersonName.message),
  }),
) {}
