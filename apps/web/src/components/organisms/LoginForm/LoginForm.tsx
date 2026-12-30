import { useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { Link } from 'react-router'
import { cn } from '../../../lib/cn'
import { focusFirstInvalid } from '../../../lib/focusFirstInvalid'
import { Button } from '../../atoms/Button'
import { Checkbox } from '../../atoms/Checkbox'
import { Heading } from '../../atoms/Heading'
import { Icon } from '../../atoms/Icon'
import { Text } from '../../atoms/Text'
import { TextLink } from '../../atoms/TextLink'
import { FormField } from '../../molecules/FormField'

export interface LoginFormValues {
  user: string
  password: string
  remember: boolean
}

type LoginFormErrors = Partial<Record<'user' | 'password', string>>

export interface LoginFormProps {
  onSubmit: (values: LoginFormValues) => void
  forgotPasswordPath?: string
  className?: string
}

function validate({ user, password }: LoginFormValues): LoginFormErrors {
  const errors: LoginFormErrors = {}
  if (!user.trim()) errors.user = 'Informe seu email ou usuário'
  if (!password) errors.password = 'Informe sua senha'
  return errors
}

export function LoginForm({
  onSubmit,
  forgotPasswordPath = '/recuperar-senha',
  className,
}: LoginFormProps) {
  const [values, setValues] = useState<LoginFormValues>({
    user: '',
    password: '',
    remember: false,
  })
  const [errors, setErrors] = useState<LoginFormErrors>({})

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const nextErrors = validate(values)
    // Rendered right away so the invalid fields are marked before focusing.
    flushSync(() => setErrors(nextErrors))
    focusFirstInvalid(form)
    if (Object.keys(nextErrors).length === 0) onSubmit(values)
  }

  return (
    <form
      noValidate
      aria-labelledby="login-heading"
      onSubmit={handleSubmit}
      className={cn('mx-auto flex w-full flex-col lg:max-w-80', className)}
    >
      <Heading id="login-heading">Login</Heading>
      <Text variant="lead" className="mt-6">
        Boas-vindas! Faça seu login.
      </Text>

      <div className="mt-10 flex flex-col gap-4">
        <FormField
          label="Email ou usuário"
          name="user"
          autoComplete="username"
          placeholder="usuario123"
          value={values.user}
          error={errors.user}
          onChange={(event) => setValues((v) => ({ ...v, user: event.target.value }))}
        />
        <FormField
          label="Senha"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="******"
          value={values.password}
          error={errors.password}
          onChange={(event) => setValues((v) => ({ ...v, password: event.target.value }))}
        />
      </div>

      <div className="mt-2 flex items-center justify-between gap-4">
        <Checkbox
          label="Lembrar-me"
          name="remember"
          checked={values.remember}
          onChange={(event) => setValues((v) => ({ ...v, remember: event.target.checked }))}
        />
        <TextLink as={Link} to={forgotPasswordPath}>
          Esqueci a senha
        </TextLink>
      </div>

      <Button
        type="submit"
        fullWidth
        className="mt-8"
        endIcon={<Icon name="arrow-right" />}
      >
        Login
      </Button>
    </form>
  )
}
