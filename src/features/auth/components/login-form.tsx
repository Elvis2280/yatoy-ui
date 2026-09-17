import { Eye } from 'lucide-react'
import { Link } from '@tanstack/react-router'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from '@/components/ui/input-group'
import { Separator } from '@/components/ui/separator'

export function LoginForm() {
  return (
    <Card className="border-border bg-card gap-0 rounded-2xl py-0 shadow-lg">
      <CardHeader className="gap-3 px-6 pt-8">
        <CardTitle>
          <h2 className="text-[2rem] leading-[1.2] font-bold tracking-[-0.03em]">
            Welcome back
          </h2>
        </CardTitle>
        <CardDescription className="text-muted-foreground text-base leading-6">
          Sign in to continue tracking your workday.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6 pt-8 pb-8">
        <form aria-label="Sign in" className="space-y-6">
          <FieldGroup className="gap-5">
            <Field className="gap-2">
              <FieldLabel htmlFor="email">Work email</FieldLabel>
              <Input
                autoComplete="email"
                className="h-12"
                id="email"
                inputMode="email"
                placeholder="ya@toy.com"
                type="email"
              />
            </Field>

            <Field className="gap-2">
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <InputGroup className="h-12">
                <InputGroupInput
                  autoComplete="current-password"
                  id="password"
                  placeholder="••••••••••"
                  type="password"
                />
                <InputGroupAddon align="inline-end" aria-hidden="true">
                  <Eye
                    className="text-muted-foreground size-5"
                    strokeWidth={2}
                  />
                </InputGroupAddon>
              </InputGroup>
            </Field>
          </FieldGroup>

          <Button className="h-auto p-0" type="button" variant="link">
            Forgot password?
          </Button>

          <Button className="w-full text-base" size="lg" type="button">
            Start tracking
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
            <span>New to Yatoy?</span>
            <Button asChild className="h-auto p-0 text-sm" variant="link">
              <Link to="/sign-up">Create an account!</Link>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
