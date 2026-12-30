import { Link } from 'react-router'
import { AuthSwitchPrompt } from '../../components/molecules/AuthSwitchPrompt'
import { AuthBanner } from '../../components/organisms/AuthBanner'
import { SignupForm, type SignupFormValues } from '../../components/organisms/SignupForm'
import { SocialLogin } from '../../components/organisms/SocialLogin'
import { AuthTemplate } from '../../components/templates/AuthTemplate'
import { signupBanner } from '../../config/authBanners'
import { socialProviders } from '../../config/socialProviders'
import { useDocumentTitle } from '../../lib/useDocumentTitle'

// TODO: integrar com a API de cadastro quando o endpoint existir.
function handleSignup(_values: SignupFormValues) {}

// TODO: iniciar o fluxo OAuth do provedor escolhido.
function handleSocialLogin(_providerId: string) {}

export function SignupPage() {
  useDocumentTitle('Cadastro')

  return (
    <AuthTemplate
      banner={
        <AuthBanner
          {...signupBanner}
          alt="Mulher de óculos em frente a um notebook, cercada por telas verdes com retratos de pessoas, com o logo code connect"
        />
      }
      footer={
        <>
          <SocialLogin providers={socialProviders} onSelect={handleSocialLogin} />
          <AuthSwitchPrompt
            as={Link}
            to="/login"
            layout="inline"
            question="Já tem conta?"
            linkLabel="Faça seu login!"
            linkIcon="login"
          />
        </>
      }
    >
      <SignupForm onSubmit={handleSignup} />
    </AuthTemplate>
  )
}
