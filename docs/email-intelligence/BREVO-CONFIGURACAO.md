> Atualização: o IP já foi liberado, a conta foi consultada e o subdomínio `emails.gilberto-souza.com` e remetente foram criados. Veja [configuração atual](BREVO-SUBDOMINIO.md). O diagnóstico abaixo registra o estado anterior.

# Livro Gilberto — diagnóstico Resend e preparação da Brevo

Data: 08/09/2026. Repositório remoto analisado no commit `352f3610cc5971e86fc84921bfbcf9cebeb2380c`. A cópia local está em `ca72d6708bc6410c847e710834a53ded16739a34` e contém alterações anteriores; a análise do GitHub foi feita em checkout separado. Nenhum código de envio, DNS, conta ou deploy foi alterado. Nenhum email foi enviado. A chave Brevo foi usada apenas em memória para consultas à API oficial; não foi gravada em arquivo.

## Resultado

É possível usar Brevo junto com Resend. O limite público gratuito combinado é 400 mensagens/dia (100 Resend + 300 Brevo), sujeito ao teto mensal Resend e ao consumo dos outros fluxos. Não foi encontrada configuração de duas contas Resend; o código usa `RESEND_API_KEY`. Isso não comprova qual plano está ativo na conta de produção.

O domínio indicado pelas campanhas e pelo DNS é **gilberto-souza.com**, com hífen. O DNS autoritativo está na **Cloudflare** (`beth.ns.cloudflare.com` e `miles.ns.cloudflare.com`).

## Como o projeto envia hoje

- Next.js com SDK `resend`; persistência via Cloudflare D1 em `src/lib/d1.js`.
- `app/api/crm/enqueue-lead-sequence/route.js`: agenda 15 mensagens por lead, separadas por três dias, nos idiomas português, inglês e espanhol.
- `app/api/cron/send-emails/route.js`: busca pendentes em `email_queue`, consulta descadastro em `contact_status`, gera HTML por sequência/idioma, envia pelo Resend e grava `email_logs.resend_id`.
- O SELECT tem `LIMIT 10`. `vercel.json` agenda esse cron uma vez por dia, às 12:00 UTC (09:00 São Paulo). Assim, apenas o agendamento versionado processa até 10 mensagens da fila por dia; chamadas adicionais e outros fluxos são separados. Não foi verificado o agendamento efetivamente implantado.
- `app/api/subscribe/route.js`: envio imediato de guia. `app/api/send-order-email/route.js` e `app/api/send-superacao-order-email/route.js`: emails de pedidos. Esses caminhos consomem a mesma chave Resend.
- `app/api/webhooks/resend/route.js`: verifica assinatura Svix, registra entrega/abertura/clique/falha e interrompe mensagens pendentes em casos de bounce/reclamação. A supressão durável entre provedores deve ser conferida na integração; interromper a fila existente não basta para impedir novos enfileiramentos.
- `app/api/unsubscribe/route.js`: mantém o descadastro no D1 e interrompe pendentes. Reaproveitar essa preferência global para ambos os provedores.
- `send-bulk.js` e `send-fathers-day.js`: scripts separados com lotes de 50, sem orçamento diário centralizado. Não devem operar em paralelo com uma nova distribuição de cotas sem compartilhar a contagem e as supressões.
- Não há implementação Brevo no commit analisado. Apenas autenticar o domínio não fará o projeto passar a enviar por ela.

Fonte: [código analisado](https://github.com/andreajoa/Livro-Gilberto/tree/352f3610cc5971e86fc84921bfbcf9cebeb2380c).

## Domínio e DNS observados

Consulta DNS pública via Google DNS em 08/09/2026:

| Nome | Tipo | Situação observada |
|---|---|---|
| `gilberto-souza.com` | NS | Cloudflare, servidores beth e miles |
| `gilberto-souza.com` | TXT/SPF | `v=spf1 include:secureserver.net -all` |
| `resend._domainkey.gilberto-souza.com` | TXT | Chave pública DKIM publicada |
| `send.gilberto-souza.com` | MX | `10 feedback-smtp.sa-east-1.amazonses.com.` |
| `send.gilberto-souza.com` | TXT/SPF | SPF publicado com include em subdomínio `_spfm` |
| `_dmarc.gilberto-souza.com` | TXT | `v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net;` |
| `gilbertosouza.com` (sem hífen) | NS | Consulta retornou NXDOMAIN |

Os registros publicados são compatíveis com a configuração Resend; DNS sozinho não confirma o status da conta no provedor. Os defaults dos emails de pedido usam o domínio sem hífen, enquanto campanhas usam o domínio com hífen. A variável `EMAIL_FROM` de produção precisa ser conferida para determinar o remetente efetivo. Na cópia local lida, `EMAIL_FROM` não estava definido e `OWNER_EMAIL` usava o domínio sem hífen.

## Bloqueio atual na Brevo

As consultas `GET /v3/account`, `GET /v3/senders/domains` e `GET /v3/senders` retornaram `unauthorized`, com a mensagem de IP não reconhecido. Logo, ainda não foi possível confirmar plano real, `relay.enabled`, remetentes, domínios ou os valores DNS específicos da conta.

IP informado pela própria Brevo: `2804:14d:32b4:42d2:d553:931d:9d5c:b1da`.

Ação necessária do titular: autorizar essa conexão em [Brevo — IPs autorizados](https://app.brevo.com/security/authorised_ips), mantendo as demais restrições existentes. O endereço é o observado nesta conexão e pode mudar. Não desativar globalmente a proteção de IP para resolver esse caso.

## Configuração concreta após liberar o acesso

1. Ler conta, domínio e remetentes; confirmar se `gilberto-souza.com` já existe antes de criar.
2. Em Brevo → Configurações → Remetentes, domínios e IPs → Domínios, adicionar `gilberto-souza.com` caso ausente.
3. Obter os registros reais de Brevo code e DKIM. Os valores ainda não estão disponíveis: não criar registros com exemplos da documentação.
4. Na zona Cloudflare `gilberto-souza.com`, adicionar o TXT Brevo code e o DKIM solicitado. Para CNAME de autenticação, usar DNS only. Preservar o DKIM Resend, os registros de `send`, MX e SPF existentes.
5. Manter o único DMARC já publicado, com `p=quarantine`; revisar eventual requisito Brevo sem duplicar o registro ou reduzir sua política.
6. Executar a autenticação Brevo e confirmar os indicadores retornados. Se pendente, verificar propagação e nomes dos registros.
7. Cadastrar/verificar `Gilberto de Souza <contato@gilberto-souza.com>` como remetente, após conferir o endereço pretendido contra a configuração efetiva. Confirmar também a habilitação transacional da conta.
8. Preparar a integração de backend e a configuração de segredo `BREVO_API_KEY` no ambiente de execução. Não usar prefixo `NEXT_PUBLIC_` para a chave.
9. Antes de qualquer disparo real, validar configuração, fila, deduplicação, cotas e supressões em modo sem envio. O teste real deve ter destinatário e conteúdo definidos pelo usuário.

## Integração proposta para aproveitar as cotas

Reutilizar templates, sequências e fila D1, introduzindo um adaptador de envio com `resend` e `brevo`. Gravar `provider` e `provider_message_id`, preservando histórico e relatórios existentes. Não gravar IDs Brevo como se fossem IDs Resend.

O orçamento diário deve ser persistido e reservado atomicamente por provedor, incluindo pedidos, guias, testes e scripts que compartilhem a conta. Controlar também o limite mensal Resend. A capacidade total não significa 400 emails de campanha se parte da cota estiver sendo usada em pedidos e outros envios.

Rever o processamento de 10 mensagens por execução junto com tempo máximo de função e agendamento disponível. Não basta aumentar o LIMIT para 400. É necessário reservar itens antes do envio, impedir execução concorrente do mesmo item e reconciliar falhas incertas, além de manter excedentes pendentes para outro dia.

Adicionar webhook Brevo autenticado e deduplicado, traduzindo eventos para o modelo comum e alimentando supressões globais. Não usar outro provedor como repetição imediata após timeout: a primeira solicitação pode já ter sido aceita. A seleção deve acontecer antes do envio, com base na capacidade reservada.

## Pesquisa oficial de apoio

### Brevo ao lado de Resend — configuração e limites

Pesquisa em fontes oficiais em 8 de setembro de 2026. Nenhuma chave foi utilizada nesta pesquisa e nenhuma conta foi alterada.

## Capacidade gratuita

- **Resend Free: 100 emails/dia e 3.000/mês**, incluindo envios e recebimentos. Os 200/dia mencionados precisam ser confirmados no plano real da conta. [Preços](https://resend.com/pricing), [cotas oficiais](https://resend.com/docs/knowledge-base/account-quotas-and-limits).
- **Brevo Free: 300 envios/dia**, renovados diariamente, sem acumular saldo. A Brevo pode colocar até 1.000 emails excedentes em fila de retry. Por isso, o aplicativo deve controlar sua própria fila e não despachar excedentes esperando rejeição imediata. [Limites Free](https://help.brevo.com/hc/en-us/articles/208580669-FAQs-What-are-the-limits-of-the-Free-plan).
- A soma pública padrão é **400/dia**, com limite mensal adicional do Resend. Os serviços oferecem capacidade separada; autenticar o domínio não divide automaticamente os envios.

## Configurar domínio sem interromper Resend

1. Identificar o domínio do endereço `From` atualmente utilizado e quem hospeda seu DNS autoritativo.
2. Brevo → Settings → Senders, Domains, IPs → Domains → Add a domain. Usar exatamente o domínio do remetente.
3. Escolher autenticação manual quando for necessário preservar e revisar DNS existente. Obter os valores específicos gerados para essa conta: **Brevo code TXT**, **DKIM (um TXT ou dois CNAME)** e **DMARC TXT**. Nunca usar valores demonstrativos da documentação.
4. Publicar os registros solicitados preservando registros do Resend, MX e SPF existentes. Para a autenticação padrão da Brevo, **não é necessário adicionar SPF ou MX**; estes são fornecidos para IP dedicado.
5. Manter **um único DMARC**: revisar o registro existente e seus destinatários `rua`, sem criar outro ou enfraquecer automaticamente a política. A autenticação automática pode substituir o DMARC existente.
6. Clicar em Authenticate this email domain e conferir o status. Propagação pode levar até 48 horas. [Guia oficial de autenticação](https://help.brevo.com/hc/en-us/articles/12163873383186-Authenticate-your-domain-with-Brevo-Brevo-code-DKIM-DMARC).

Depois, cadastrar o nome e endereço de remetente e verificar seu status. A documentação requer verificar o email remetente e autenticar seu domínio. [Senders and domains](https://developers.brevo.com/docs/getting-started-with-senders-and-domains).

Confirmar também que a plataforma transacional está habilitada; domínio autenticado sozinho não comprova isso. Se estiver desativada, a Brevo orienta solicitar ativação pelo suporte. [Problemas SMTP](https://help.brevo.com/hc/en-us/articles/115000188150-Troubleshooting-Issues-with-Brevo-SMTP).

## API para diagnóstico e configuração

Base `https://api.brevo.com/v3`; autenticação por cabeçalho `api-key`, somente no servidor.

| Ação | Método / caminho | Evidência |
|---|---|---|
| Conferir conta, planos, créditos e `relay.enabled` | `GET /account` | [Account](https://developers.brevo.com/reference/get-account) |
| Listar domínios e status | `GET /senders/domains` | [Domains](https://developers.brevo.com/reference/get-domains) |
| Criar domínio e obter DNS requerido | `POST /senders/domains`, JSON `{"name":"dominio.com"}` | [Create domain](https://developers.brevo.com/reference/create-domain) |
| Consultar DNS/status do domínio | `GET /senders/domains/{domainName}` | [Domain verification](https://developers.brevo.com/docs/domain-authentication-and-verification) |
| Verificar autenticação depois do DNS | `PUT /senders/domains/{domainName}/authenticate` | [Domain authentication](https://developers.brevo.com/docs/domain-authentication-and-verification) |
| Cadastrar remetente | `POST /senders`, com `name` e `email` | [Create sender](https://developers.brevo.com/reference/create-sender) |
| Enviar pelo backend | `POST /smtp/email` | [Send transactional email](https://developers.brevo.com/reference/send-transac-email) |

## Recomendações de integração (inferência de engenharia)

- Manter fila única com provedor, identificador lógico, estado e ID retornado. Reservar cota por provedor de forma atômica, contando destinatários e outros fluxos que usem a mesma conta; preservar capacidade para emails essenciais.
- Aceitação da API não equivale a entrega. Em timeout ou erro ambíguo, não repetir imediatamente pelo outro provedor: marcar resultado incerto e reconciliar logs/webhooks. Brevo documenta idempotência de batch por `headers.idempotencyKey`, com TTL de **30 minutos**; isso não evita duplicidade entre provedores. [Idempotência](https://developers.brevo.com/docs/heterogenous-versions-batch-emails).
- Centralizar descadastro/supressão no banco e aplicar antes de qualquer envio pelos dois serviços. Consumir eventos de unsubscribe, hard bounce e spam. A Brevo expõe esses eventos e, por padrão, descadastro transacional bloqueia apenas aquele remetente; não propaga para Resend. [Webhooks](https://developers.brevo.com/docs/transactional-webhooks), [Tipos de bloqueio](https://help.brevo.com/hc/en-us/articles/209458705-FAQs-What-are-the-different-types-of-blocklisted-contacts).
- Confirmar se os disparos do projeto são campanhas ou mensagens acionadas pelo usuário antes de escolher a API apropriada. Guardar a chave em secret de backend, nunca no frontend, git ou documentação.
