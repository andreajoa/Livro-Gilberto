# Brevo — subdomínio de envio

Atualização de 08/09/2026. Esta configuração substitui a proposta anterior de usar o domínio raiz na Brevo.

## Confirmado pela API

- Plano `free`, `credits: 300`, `creditsType: sendLimit`.
- Serviço transacional: `relay.enabled: true`.
- Subdomínio criado: `emails.gilberto-souza.com` (ID `6aa06cd92eaa2867430094d1`).
- Remetente criado: `Gilberto de Souza <contato@emails.gilberto-souza.com>` (ID `2`).
- Autenticação concluída após publicação pelo usuário: `verified: true`, `authenticated: true`.
- Remetente confirmado ativo após autenticação: `active: true`.
- Brevo code, DKIM 1, DKIM 2 e DMARC retornam `status: true`. A chamada de autenticação retornou HTTP 200: `Domain has been authenticated successfully.`

## Registros publicados e verificados

Os três registros abaixo foram publicados pelo usuário e conferidos via DNS público e API Brevo:

| Tipo | Nome | Conteúdo/destino |
|---|---|---|
| TXT | `emails` | `brevo-code:6e8c93ec5cce8006ad39daf71c25db27` |
| CNAME | `brevo1._domainkey.emails` | `b1.emails-gilberto-souza-com.dkim.brevo.com` |
| CNAME | `brevo2._domainkey.emails` | `b2.emails-gilberto-souza-com.dkim.brevo.com` |

Usar DNS only (nuvem cinza) nos dois CNAMEs, sem flattening desses registros. Os nomes DKIM acima incluem `.emails` porque a zona editada é o domínio raiz, enquanto o domínio autenticado é o subdomínio.

O arquivo `brevo-emails-cloudflare.txt` preserva os três registros para referência. Para uma eventual importação em DNS → Import and Export, desmarcar **Proxy imported DNS records**. Não é necessário importar novamente. [Instruções oficiais](https://developers.cloudflare.com/dns/manage-dns-records/how-to/import-and-export/).

A API já marcou `dmarc_record.status: true`; o DNS do subdomínio não tem DMARC próprio e o domínio raiz publica `p=quarantine`. Manter essa política herdada; não publicar o exemplo `p=none` sugerido na resposta da Brevo. Não há necessidade de alterar o DNS do domínio raiz para essa etapa.

O usuário publicou os registros pela Cloudflare. Após conferir os valores DNS, foi executada a autenticação pela API Brevo com sucesso. Nenhum email de campanha ou teste foi enviado pelo agente.

## Próxima etapa: uso pelo projeto

A configuração do domínio e remetente na Brevo está concluída. O aplicativo ainda não foi alterado para enviar pela Brevo.

Na integração, usar o remetente `Gilberto de Souza <contato@emails.gilberto-souza.com>`, guardar `BREVO_API_KEY` somente no backend e definir Reply-To para uma caixa existente confirmada pelo titular. Criar um remetente não cria uma caixa postal no subdomínio.

Um teste real de entrega ainda não foi realizado; precisa de destinatário e conteúdo definidos. A autenticação bem-sucedida comprova a configuração, não a entrega na caixa de entrada.

A chave de API não foi gravada no projeto ou nestes arquivos.

[Autenticação Brevo](https://help.brevo.com/hc/en-us/articles/12163873383186-Authenticate-your-domain-with-Brevo-Brevo-code-DKIM-DMARC) · [Verificação pela API](https://developers.brevo.com/docs/domain-authentication-and-verification).
