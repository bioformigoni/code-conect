import { useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { cn } from '../../../lib/cn'
import { focusFirstInvalid } from '../../../lib/focusFirstInvalid'
import { Button } from '../../atoms/Button'
import { Checkbox } from '../../atoms/Checkbox'
import { Heading } from '../../atoms/Heading'
import { Icon } from '../../atoms/Icon'
import { Text } from '../../atoms/Text'
import { FormField } from '../../molecules/FormField'

export interface SignupFormValues {
  name: string
  email: string
  password: string
  remember: boolean
}

type SignupFormErrors = Partial<Record<'name' | 'email' | 'password', string>>

export interface SignupFormProps {
  onSubmit: (values: SignupFormValues) => void
  className?: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate({ name, email, password }: SignupFormValues): SignupFormErrors {
  const errors: SignupFormErrors = {}
  if (!name.trim()) errors.name = 'Informe seu nome'
  if (!email.trim()) errors.email = 'Informe seu email'
  else if (!emailPattern.test(email.trim())) errors.email = 'Informe um email válido'
  if (!password) errors.password = 'Informe sua senha'
  return errors
}

export function SignupForm({ onSubmit, className }: SignupFormProps) {
  const [values, setValues] = useState<SignupFormValues>({
    name: '',
    email: '',
    password: '',
    remember: false,
  })
  const [errors, setErrors] = useState<SignupFormErrors>({})

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const nextErrors = validate(values)
    // Rendered right away so the invalid fields are marked before focusing.
    flushSync(() => setErrors(nextErrors))
    focusFirstInvalid(form)
    if (Object.keys(nextErrors).length === 0) {
      onSubmit({ ...values, name: values.name.trim(), email: values.email.trim() })
    }
  }

  return (
    <form
      noValidate
      aria-labelledby="signup-heading"
      onSubmit={handleSubmit}
      className={cn('flex w-full flex-col', className)}
    >
      <Heading id="signup-heading">Cadastro</Heading>
      <Text variant="lead" className="mt-6">
        Olá! Preencha seus dados.
      </Text>

      <div className="mt-8 flex flex-col gap-4">
        <FormField
          label="Nome"
          name="name"
          autoComplete="name"
          placeholder="Nome completo"
          value={values.name}
          error={errors.name}
          onChange={(event) => setValues((v) => ({ ...v, name: event.target.value }))}
        />
        <FormField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Digite seu email"
          value={values.email}
          error={errors.email}
          onChange={(event) => setValues((v) => ({ ...v, email: event.target.value }))}
        />
        <FormField
          label="Senha"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="******"
          value={values.password}
          error={errors.password}
          onChange={(event) => setValues((v) => ({ ...v, password: event.target.value }))}
        />
      </div>

      <Checkbox
        label="Lembrar-me"
        name="remember"
        className="mt-2 self-start"
        checked={values.remember}
        onChange={(event) => setValues((v) => ({ ...v, remember: event.target.checked }))}
      />

      <Button
        type="submit"
        fullWidth
        className="mt-8"
        endIcon={<Icon name="arrow-right" />}
      >
        Cadastrar
      </Button>
    </form>
  )
}
