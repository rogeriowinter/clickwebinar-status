// Relógio da conferência (Worker `clickwebinar-relogio-status`, conta Cloudflare da ClickWebinar).
// O agendador do GitHub não dispara o "Uptime CI" deste repositório pelo horário (09/12/2026: nenhuma
// execução agendada desde a criação, mesmo com o cron registrado de novo). Este Worker roda de 5 em
// 5 minutos pelo gatilho de horário da Cloudflare e pede ao GitHub que rode o robô de conferência.
// Secret: GITHUB_TOKEN, um token fine-grained só deste repositório, com "Actions: read and write".
const ROBO = 'https://api.github.com/repos/rogeriowinter/clickwebinar-status/actions/workflows/uptime.yml/dispatches'

async function disparar(env) {
  if (!env.GITHUB_TOKEN) throw new Error('falta o secret GITHUB_TOKEN')
  const r = await fetch(ROBO, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'clickwebinar-relogio-status',
    },
    body: JSON.stringify({ ref: 'master' }),
  })
  if (r.status !== 204) throw new Error(`o GitHub respondeu ${r.status}: ${(await r.text()).slice(0, 200)}`)
}

export default {
  async scheduled(_evento, env, ctx) {
    ctx.waitUntil(disparar(env))
  },
  async fetch() {
    return new Response('Não encontrado', { status: 404 })
  },
}
