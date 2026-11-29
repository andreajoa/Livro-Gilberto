const fs = require('fs');

// ⚙️ CONFIGURAÇÕES (Mude aqui para novas campanhas)
const ARQUIVO_MASTER = 'master_emails.csv';
const ARQUIVO_HISTORICO = 'historico_envios-campanha2.csv';
const ARQUIVO_HTML = 'closure-email-v2.html'; // Novo layout
const ASSUNTO = "She doesn't owe you closure. But you owe yourself peace."; // Novo assunto
const QUANTIDADE_HOJE = 190;
const TAMANHO_LOTE = 50;
const REMETENTE = 'Gilberto de Souza <contato@gilberto-souza.com>';

// 1. Ler API Key
const env = fs.readFileSync('.env.local', 'utf8');
const match = env.match(/RESEND_API_KEY=["']?([^"'\r\n]+)["']?/);
const apiKey = match ? match[1] : null;
if (!apiKey) { console.error('❌ RESEND_API_KEY não encontrada no .env.local'); process.exit(1); }

// 2. Ler Listas
const extrairEmails = (arq) => fs.existsSync(arq) 
  ? fs.readFileSync(arq, 'utf8').split('\n').map(e => e.trim().toLowerCase()).filter(e => e.includes('@')) 
  : [];

const master = extrairEmails(ARQUIVO_MASTER);
const historico = extrairEmails(ARQUIVO_HISTORICO);
const historicoSet = new Set(historico);

// 3. Filtrar quem falta
const faltam = master.filter(email => !historicoSet.has(email));

console.log('\n📊 RELATÓRIO DE STATUS:');
console.log(`   📦 Lista Mestre: ${master.length} emails`);
console.log(`   ✅ Já Enviados (Histórico): ${historico.length} emails`);
console.log(`   ⏳ Faltam Enviar: ${faltam.length} emails`);

const enviarHoje = faltam.slice(0, QUANTIDADE_HOJE);
console.log(`   🚀 Selecionados para HOJE: ${enviarHoje.length} emails\n`);

if (enviarHoje.length === 0) {
  console.log('🎉 Parabéns! Todos os emails da lista mestre já foram enviados.');
  process.exit(0);
}

// 4. Preparar Envio
const html = fs.existsSync(ARQUIVO_HTML) ? fs.readFileSync(ARQUIVO_HTML, 'utf8') : '<p>Conteúdo do email</p>';
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function executar() {
  const lotes = [];
  for (let i = 0; i < enviarHoje.length; i += TAMANHO_LOTE) {
    lotes.push(enviarHoje.slice(i, i + TAMANHO_LOTE));
  }

  let novosEnviados = [];

  for (let i = 0; i < lotes.length; i++) {
    const batch = lotes[i].map(email => ({ from: REMETENTE, to: [email], subject: ASSUNTO, html }));
    
    try {
      const res = await fetch('https://api.resend.com/emails/batch', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(batch)
      });
      const data = await res.json();
      
      if (data.data) {
        console.log(`✅ Lote ${i+1}/${lotes.length} enviado! (${lotes[i].length} emails)`);
        novosEnviados = [...novosEnviados, ...lotes[i]];
      } else {
        console.error(`❌ Erro Lote ${i+1}:`, JSON.stringify(data));
      }
    } catch (err) {
      console.error(`❌ Erro de conexão Lote ${i+1}:`, err.message);
    }
    await sleep(2000); // Pausa de segurança
  }

  // 5. ATUALIZAR O HISTÓRICO (A Mágica da Organização)
  const historicoAtualizado = [...new Set([...historico, ...novosEnviados])];
  fs.writeFileSync(ARQUIVO_HISTORICO, historicoAtualizado.join('\n'));
  
  console.log(`\n🎉 CONCLUÍDO COM SUCESSO!`);
  console.log(`📦 Histórico atualizado. Total geral de enviados agora: ${historicoAtualizado.length}`);
}

executar();
