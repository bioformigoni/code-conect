import { Link } from 'react-router'
import { AuthSwitchPrompt } from '../../components/molecules/AuthSwitchPrompt'
import { AuthBanner } from '../../components/organisms/AuthBanner'
import { LoginForm, type LoginFormValues } from '../../components/organisms/LoginForm'
import { SocialLogin, type SocialProvider } from '../../components/organisms/SocialLogin'
import { AuthTemplate } from '../../components/templates/AuthTemplate'

const socialProviders: SocialProvider[] = [
  { id: 'github', label: 'Github', iconSrc: '/github.png' },
  { id: 'google', label: 'Gmail', iconSrc: '/gmail.png' },
]

// TODO: integrar com a API de autenticação quando o endpoint existir.
function handleLogin(_values: LoginFormValues) {}

// TODO: iniciar o fluxo OAuth do provedor escolhido.
function handleSocialLogin(_providerId: string) {}

export function LoginPage() {
  return (
    <AuthTemplate
      banner={
        <AuthBanner
          src="/banner-login.png"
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
