import { useState } from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from '@/features/auth/validation/auth.schemas'

interface ForgotPasswordDialogProps {
  defaultEmail: string
}

export function ForgotPasswordDialog({
  defaultEmail,
}: ForgotPasswordDialogProps) {
  const [open, setOpen] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    defaultValues: { email: defaultEmail },
    resolver: yupResolver(resetPasswordSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  })

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen)
    reset({ email: nextOpen ? defaultEmail : '' })
  }

  const onSubmit: SubmitHandler<ResetPasswordFormValues> = () => undefined

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="h-auto p-0" type="button" variant="link">
          Forgot password?
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Reset your password?</DialogTitle>
          <DialogDescription>
            Enter your work email to continue with a password reset.
          </DialogDescription>
        </DialogHeader>

        <form
          noValidate
          className="space-y-6"
          onSubmit={handleSubmit(onSubmit)}
        >
          <FieldGroup>
            <Field
              className="gap-2"
              data-invalid={errors.email ? 'true' : undefined}
            >
              <FieldLabel htmlFor="forgot-password-email">
                Work email
              </FieldLabel>
              <Input
                autoComplete="email"
                aria-describedby={
                  errors.email ? 'forgot-password-email-error' : undefined
                }
                aria-invalid={errors.email ? 'true' : 'false'}
                className="h-12"
                id="forgot-password-email"
                inputMode="email"
                placeholder="you@company.com"
                type="email"
                {...register('email')}
              />
              <FieldError
                id="forgot-password-email-error"
                errors={[errors.email]}
              />
            </Field>
          </FieldGroup>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Reset password</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
