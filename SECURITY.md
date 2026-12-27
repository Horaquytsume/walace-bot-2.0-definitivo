# Política de Segurança — Walace Bot 2.0

## Versões Suportadas

| Versão / Branch | Suportada |
| --- | --- |
| `main` (última revisão) | Sim |
| Branches antigas / forks | Não |

## Como Reportar uma Vulnerabilidade

Por favor, **não** abra issues públicas para falhas de segurança.

1. Acesse a aba **Security** do repositório no GitHub.
2. Clique em **Advisories** > **Report a vulnerability** (GitHub Security Advisories).
3. Descreva o problema, o impacto e os passos para reprodução.

Responderemos assim que possível para confirmar o recebimento e planejar a correção.

## Proteção de Chaves de API e Segredos

- **Nunca** exponha chaves de API (como `GEMINI_API_KEY`, tokens ou credenciais) no código frontend (`index.html`, JS, CSS ou `manifest.json`).
- Utilize sempre variáveis de ambiente no backend (`integracao-ia/backend`) ou GitHub Secrets nos workflows do GitHub Actions.
- Caso uma chave seja comprometida acidentalmente, revogue-a imediatamente no provedor e gere uma nova.

## Boas Práticas e Conformidade com a LGPD

- O Walace Bot 2.0 prioriza o armazenamento local no navegador (`localStorage`) para dados de progresso e preferências do usuário.
- Não coletamos nem compartilhamos dados pessoais sensíveis sem necessidade ou consentimento explícito.
- Ao utilizar recursos de IA ou voz no backend, evite enviar informações pessoais identificáveis (CPF, senhas, endereço, dados bancários).
- Usuários podem limpar ou exportar seus dados locais a qualquer momento nas configurações/backup do aplicativo.
