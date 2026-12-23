import { Link } from '@tanstack/react-router'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import {
  signupSchema,
  type SignupFormValues,
} from '@/features/auth/validation/auth.schemas'

export function SignupForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: yupResolver(signupSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  })

  const onSubmit: SubmitHandler<SignupFormValues> = () => undefined

  return (
    <Card className="border-border bg-card gap-0 rounded-2xl py-0 shadow-lg">
      <CardHeader className="gap-3 px-6 pt-8">
        <CardTitle>
          <h2 className="text-[2rem] leading-[1.2] font-bold tracking-[-0.03em]">
            Create account
          </h2>
        </CardTitle>
        <CardDescription className="text-muted-foreground text-base leading-6">
          Set up your workspace in less than a minute.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6 pt-8 pb-8">
        <form
          noValidate
          aria-label="Create account"
          className="space-y-6"
          onSubmit={handleSubmit(onSubmit)}
        >
          <FieldGroup className="gap-5">
            <Field
              className="gap-2"
              data-invalid={errors.fullName ? 'true' : undefined}
            >
              <FieldLabel htmlFor="full-name">Full name</FieldLabel>
              <Input
                autoComplete="name"
                aria-describedby={
                  errors.fullName ? 'signup-full-name-error' : undefined
                }
                aria-invalid={errors.fullName ? 'true' : 'false'}
                className="h-12"
                id="full-name"
                placeholder="Alex Morgan"
                type="text"
                {...register('fullName')}
              />
              <FieldError
                id="signup-full-name-error"
                errors={[errors.fullName]}
              />
            </Field>

            <Field
              className="gap-2"
              data-invalid={errors.email ? 'true' : undefined}
            >
              <FieldLabel htmlFor="signup-email">Work email</FieldLabel>
              <Input
                autoComplete="email"
                aria-describedby={
                  errors.email ? 'signup-email-error' : undefined
                }
                aria-invalid={errors.email ? 'true' : 'false'}
                className="h-12"
                id="signup-email"
                inputMode="email"
                placeholder="you@company.com"
                type="email"
                {...register('email')}
              />
              <FieldError id="signup-email-error" errors={[errors.email]} />
            </Field>

            <Field
              className="gap-2"
              data-invalid={errors.password ? 'true' : undefined}
            >
              <FieldLabel htmlFor="signup-password">Password</FieldLabel>
              <Input
                autoComplete="new-password"
                aria-describedby={
                  errors.password ? 'signup-password-error' : undefined
                }
                aria-invalid={errors.password ? 'true' : 'false'}
                className="h-12"
                id="signup-password"
                placeholder="Create a password"
                type="password"
                {...register('password')}
              />
              <FieldError
                id="signup-password-error"
                errors={[errors.password]}
              />
            </Field>
          </FieldGroup>

          <p className="text-foreground text-base font-semibold">
            No credit card required.
          </p>

          <Button className="w-full text-base" size="lg" type="submit">
            Create my account
          </Button>

          <div className="flex items-center gap-3" aria-hidden="true">
            <Separator className="flex-1" />
            <span className="text-muted-foreground text-xs font-semibold">
              OR
            </span>
            <Separator className="flex-1" />
          </div>

          <Button
            className="text-foreground w-full text-base"
            size="lg"
            type="button"
            variant="outline"
          >
            Continue with Google
          </Button>

          <div className="text-muted-foreground flex flex-wrap items-center justify-center gap-x-1 text-center text-sm">
            <span>Already have an account?</span>
            <Button asChild className="h-auto p-0 text-sm" variant="link">
              <Link to="/login">Sign in</Link>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
