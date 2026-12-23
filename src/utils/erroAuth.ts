import { isAuthRetryableFetchError, type AuthError } from '@supabase/supabase-js'

const MENSAGENS: Record<string, string> = {
  invalid_credentials: 'E-mail ou senha incorretos.',
  email_not_confirmed: 'Confirme seu e-mail antes de entrar. Verifique também o spam.',
  user_already_exists: 'Este e-mail já possui uma conta. Faça login.',
  email_exists: 'Este e-mail já possui uma conta. Faça login.',
  email_address_invalid: 'Informe um e-mail válido.',
  validation_failed: 'Confira os dados informados e tente novamente.',
  weak_password: 'Escolha uma senha mais forte.',
  same_password: 'A nova senha precisa ser diferente da atual.',
  over_request_rate_limit: 'Muitas tentativas. Aguarde alguns minutos e tente novamente.',
  over_email_send_rate_limit: 'Limite de envio de e-mails atingido. Tente novamente mais tarde.',
}

// Separa servidor indisponível de credencial errada, para não culpar a senha do usuário
export function mensagemErroAuth(error: AuthError): string {
  if (isAuthRetryableFetchError(error) || (error.status ?? 0) >= 500) {
    return 'Serviço indisponível no momento. Tente novamente em alguns minutos.'
  }
  return MENSAGENS[error.code ?? ''] ?? 'Não foi possível concluir a operação. Tente novamente.'
}
