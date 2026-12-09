export default function robots() {
  const allow = ['/', '/api/audiobook-sample']
  const disallow = ['/acesso/', '/api/', '/dashboard']
  return {
    rules: [
      { userAgent: '*', allow, disallow },
      { userAgent: 'GPTBot', allow, disallow },
      { userAgent: 'OAI-SearchBot', allow, disallow },
      { userAgent: 'ChatGPT-User', allow, disallow },
      { userAgent: 'PerplexityBot', allow, disallow },
      { userAgent: 'ClaudeBot', allow, disallow },
      { userAgent: 'Claude-Web', allow, disallow },
      { userAgent: 'Google-Extended', allow, disallow },
      { userAgent: 'Applebot-Extended', allow, disallow },
    ],
    sitemap: 'https://www.gilberto-souza.com/sitemap.xml',
  }
}
