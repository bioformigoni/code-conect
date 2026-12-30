import { Link } from 'react-router'
import { AuthSwitchPrompt } from '../../components/molecules/AuthSwitchPrompt'
import { AuthBanner } from '../../components/organisms/AuthBanner'
import { LoginForm, type LoginFormValues } from '../../components/organisms/LoginForm'
import { SocialLogin } from '../../components/organisms/SocialLogin'
import { AuthTemplate } from '../../components/templates/AuthTemplate'
import { loginBanner } from '../../config/authBanners'
import { socialProviders } from '../../config/socialProviders'
import { useDocumentTitle } from '../../lib/useDocumentTitle'

// TODO: integrar com a API de autenticação quando o endpoint existir.
function handleLogin(_values: LoginFormValues) {}

// TODO: iniciar o fluxo OAuth do provedor escolhido.
function handleSocialLogin(_providerId: string) {}

export function LoginPage() {
  useDocumentTitle('Login')

  return (
    <AuthTemplate
      banner={
        <AuthBanner
          {...loginBanner}
          alt="Mulher sorrindo enquanto programa em um ambiente iluminado por telas verdes, com o logo code connect"
        />
      }
      footer={
        <>
          <SocialLogin providers={socialProviders} onSelect={handleSocialLogin} />
          <AuthSwitchPrompt
            as={Link}
            to="/cadastro"
            question="Ainda não tem conta?"
            linkLabel="Crie seu cadastro!"
          />
        </>
      }
    >
      <LoginForm onSubmit={handleLogin} />
    </AuthTemplate>
  )
}
