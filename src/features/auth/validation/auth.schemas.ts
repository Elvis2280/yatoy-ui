import * as yup from 'yup'

const PASSWORD_FORMAT_MESSAGE =
  'Password must be at least 8 characters and include an uppercase letter, a number, and a symbol.'

const passwordSchema = yup
  .string()
  .required('Password is required.')
  .test(
    'password-format',
    PASSWORD_FORMAT_MESSAGE,
    (value) =>
      !value ||
      (value.length >= 8 &&
        /[A-Z]/.test(value) &&
        /[0-9]/.test(value) &&
        /[^A-Za-z0-9\s]/.test(value)),
  )

const emailSchema = yup
  .string()
  .trim()
  .required('Email is required.')
  .email('Enter a valid email address.')

export const loginSchema = yup
  .object({
    email: emailSchema,
    password: passwordSchema,
  })
  .required()

export const signupSchema = yup
  .object({
    fullName: yup.string().trim().required('Full name is required.'),
    email: emailSchema,
    password: passwordSchema,
  })
  .required()

export const resetPasswordSchema = yup
  .object({
    email: emailSchema,
  })
  .required()

export type LoginFormValues = yup.InferType<typeof loginSchema>
export type SignupFormValues = yup.InferType<typeof signupSchema>
export type ResetPasswordFormValues = yup.InferType<typeof resetPasswordSchema>
