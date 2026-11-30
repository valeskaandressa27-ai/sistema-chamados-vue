import { ref } from 'vue'
import type { User } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'

const user = ref<User | null>(null)
export const recuperacaoEmAndamento = ref(false)
let iniciado: Promise<void> | null = null

export function iniciarAuth(): Promise<void> {
  if (!iniciado) {
    iniciado = supabase.auth.getSession().then(({ data }) => {
      user.value = data.session?.user ?? null
      supabase.auth.onAuthStateChange((evento, sessao) => {
        user.value = sessao?.user ?? null
        if (evento === 'PASSWORD_RECOVERY') {
          recuperacaoEmAndamento.value = true
          if (window.location.pathname !== '/redefinir-senha') {
            window.location.replace('/redefinir-senha')
          }
        }
      })
    })
  }
  return iniciado
}

export function useAuth() {
  async function login(email: string, senha: string) {
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha })
    if (error) throw new Error('E-mail ou senha incorretos.')
  }

  async function cadastrar(nome: string, email: string, senha: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password: senha,
      options: {
        data: { full_name: nome.trim() },
        emailRedirectTo: `${window.location.origin}/login`,
      },
    })
    if (error) throw new Error(error.message)
    return { precisaConfirmarEmail: !data.session }
  }

  async function solicitarRecuperacao(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/redefinir-senha`,
    })
    if (error) throw new Error(error.message)
  }

  async function atualizarSenha(senha: string) {
    const { error } = await supabase.auth.updateUser({ password: senha })
    if (error) throw new Error(error.message)
  }

  async function logout() {
    await supabase.auth.signOut()
    recuperacaoEmAndamento.value = false
  }

  return { user, login, cadastrar, solicitarRecuperacao, atualizarSenha, logout }
}
