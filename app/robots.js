export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/acesso/', '/api/', '/dashboard'] },
      { userAgent: 'GPTBot', allow: '/', disallow: ['/acesso/', '/api/', '/dashboard'] },
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: ['/acesso/', '/api/', '/dashboard'] },
      { userAgent: 'ChatGPT-User', allow: '/', disallow: ['/acesso/', '/api/', '/dashboard'] },
      { userAgent: 'PerplexityBot', allow: '/', disallow: ['/acesso/', '/api/', '/dashboard'] },
      { userAgent: 'ClaudeBot', allow: '/', disallow: ['/acesso/', '/api/', '/dashboard'] },
      { userAgent: 'Claude-Web', allow: '/', disallow: ['/acesso/', '/api/', '/dashboard'] },
      { userAgent: 'Google-Extended', allow: '/', disallow: ['/acesso/', '/api/', '/dashboard'] },
      { userAgent: 'Applebot-Extended', allow: '/', disallow: ['/acesso/', '/api/', '/dashboard'] },
    ],
    sitemap: 'https://www.gilberto-souza.com/sitemap.xml',
  }
}
