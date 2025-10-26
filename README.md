# AUTHORITY CODE - Página de Apresentação e Captação

Bem-vindo! Esta é a página web profissional da mentoria **AUTHORITY CODE** para AMANDA LIBOAZ.

## 📋 Estrutura do Projeto

```
authority_code_website/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos CSS
├── js/
│   └── script.js       # Scripts JavaScript
├── images/             # Pasta para imagens (opcional)
└── README.md           # Este arquivo
```

## 🚀 Como Usar

### 1. Testar Localmente

Para testar a página no seu computador antes de publicar:

**Opção A: Usando Python (Recomendado)**
```bash
cd /caminho/para/authority_code_website
python3 -m http.server 8000
```
Depois acesse: `http://localhost:8000`

**Opção B: Usando Node.js**
```bash
npx http-server
```

**Opção C: Usando Live Server (VS Code)**
- Instale a extensão "Live Server" no VS Code
- Clique com botão direito no `index.html`
- Selecione "Open with Live Server"

### 2. Hospedagem

Você pode hospedar esta página em diversos serviços:

#### **Opção 1: Vercel (Recomendado - Gratuito)**
1. Crie uma conta em https://vercel.com
2. Conecte seu repositório GitHub
3. Vercel fará deploy automático

#### **Opção 2: Netlify (Gratuito)**
1. Crie uma conta em https://netlify.com
2. Arraste a pasta `authority_code_website` para o Netlify
3. Pronto! Sua página está online

#### **Opção 3: GitHub Pages (Gratuito)**
1. Crie um repositório no GitHub
2. Faça upload dos arquivos
3. Vá em Settings > Pages > Source > main branch
4. Sua página estará em `https://seu-usuario.github.io/seu-repositorio`

#### **Opção 4: Hospedagem Tradicional (Hostinger, Bluehost, etc.)**
1. Contrate um plano de hospedagem
2. Acesse o cPanel ou painel de controle
3. Use FTP ou File Manager para enviar os arquivos
4. Configure seu domínio

#### **Opção 5: AWS S3 + CloudFront**
1. Crie um bucket S3
2. Faça upload dos arquivos
3. Configure como website estático
4. Use CloudFront para CDN

## 🎯 Integração com Email Marketing e WhatsApp

### Opção 1: Zapier (Recomendado - Mais Fácil)

**Passo 1: Criar Webhook no Zapier**
1. Acesse https://zapier.com
2. Crie uma nova Zap
3. Trigger: "Webhooks by Zapier" > "Catch Raw Hook"
4. Copie a URL do webhook

**Passo 2: Configurar Ações**
- Ação 1: Enviar email (Gmail, Brevo, etc.)
- Ação 2: Enviar mensagem WhatsApp (Twilio ou Mensageria)

**Passo 3: Integrar na Página**
No arquivo `js/script.js`, procure por:
```javascript
const zapierWebhookUrl = 'https://hooks.zapier.com/hooks/catch/YOUR_ZAPIER_ID/YOUR_ZAPIER_KEY/';
```

Substitua pela sua URL do Zapier e descomente o código.

### Opção 2: Brevo (Email Marketing)

**Passo 1: Criar Conta**
1. Acesse https://www.brevo.com
2. Crie uma conta gratuita
3. Vá em Settings > API Keys > Copie sua chave

**Passo 2: Integrar na Página**
No arquivo `js/script.js`, procure por:
```javascript
const breevoApiKey = 'YOUR_BREVO_API_KEY';
```

Substitua pela sua chave API e descomente o código.

### Opção 3: Integração Manual com Backend

Se você tem um servidor próprio, crie um endpoint que receba os dados:

**Exemplo com Node.js/Express:**
```javascript
app.post('/api/captacao', (req, res) => {
    const { nome, email, whatsapp, cidade } = req.body;
    
    // Enviar email
    // Enviar WhatsApp
    // Salvar no banco de dados
    
    res.json({ sucesso: true });
});
```

## 📧 Configuração de Email

### Gmail
1. Ative 2FA na sua conta Google
2. Crie uma "Senha de Aplicativo"
3. Use no seu serviço de email marketing

### Brevo
1. Configure templates de email
2. Use a API para enviar

### SendGrid
1. Crie uma conta em https://sendgrid.com
2. Configure chaves API
3. Integre com seu backend

## 💬 Configuração de WhatsApp

### Opção 1: Link Direto (Mais Simples)
A página já gera links de WhatsApp automaticamente:
```javascript
generateWhatsAppLink('11999999999', 'Olá, gostaria de saber mais sobre a AUTHORITY CODE')
```

### Opção 2: Twilio (Para Automação)
1. Crie conta em https://twilio.com
2. Configure número de WhatsApp
3. Integre com seu backend

### Opção 3: Wix ou Similar
Se usar Wix, integre diretamente no seu painel

## 🌐 Configurar Domínio

### Sugestões de Domínio
- `authoritycode.com.br` (Profissional, memorável)
- `amandaliboaz.com.br` (Pessoal, autoridade de marca)
- `codigoautoridade.com.br` (Em português, SEO local)

### Como Registrar
1. Acesse https://registro.br (para .br)
2. Ou use GoDaddy, Namecheap, etc.
3. Custe ~R$ 40-80 por ano

### Como Apontar para Hospedagem
1. Obtenha os nameservers da sua hospedagem
2. Configure no painel do registrador
3. Aguarde propagação (até 48h)

## 🔧 Personalização

### Mudar Cores
No arquivo `css/styles.css`, procure por:
```css
:root {
    --primary-color: #D4AF37;      /* Cor dourada principal */
    --dark-bg: #1a1a1a;            /* Fundo escuro */
    --light-text: #FFFFFF;         /* Texto claro */
    --accent-blue: #2E5090;        /* Azul de destaque */
}
```

### Mudar Textos
Edite diretamente no `index.html`

### Adicionar Logo
1. Salve a logo em `images/logo.png`
2. Adicione no HTML:
```html
<img src="images/logo.png" alt="Logo" class="logo">
```

### Adicionar Vídeo
No Hero Section, adicione:
```html
<iframe width="560" height="315" src="https://www.youtube.com/embed/SEU_VIDEO_ID" frameborder="0" allowfullscreen></iframe>
```

## 📊 Analytics

### Google Analytics
1. Crie conta em https://analytics.google.com
2. Obtenha seu ID de rastreamento
3. Adicione ao `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Rastreamento de Conversão
A página já rastreia cliques em CTAs. Verifique o console do navegador.

## 🐛 Debug

### Visualizar Leads Capturados
1. Abra o Console do Navegador (F12)
2. Digite: `exportLeads()`
3. Os leads serão exibidos em tabela

### Testar Formulário
1. Preencha o formulário com dados de teste
2. Verifique o console para mensagens
3. Verifique o localStorage para dados salvos

## 📱 Responsividade

A página é totalmente responsiva para:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (até 767px)

Teste em diferentes tamanhos usando F12 > Device Toggle

## ✅ Checklist Antes de Publicar

- [ ] Testar em desktop, tablet e mobile
- [ ] Testar formulário e captação
- [ ] Configurar integração com email
- [ ] Configurar integração com WhatsApp
- [ ] Adicionar Google Analytics
- [ ] Registrar domínio
- [ ] Configurar SSL (HTTPS)
- [ ] Testar velocidade de carregamento
- [ ] Otimizar imagens
- [ ] Verificar SEO

## 🚀 Próximos Passos

1. **Publicar a página** em um domínio profissional
2. **Configurar email marketing** para automação
3. **Criar funil de vendas** (webinar → mentoria)
4. **Integrar com CRM** para gerenciar leads
5. **Analisar métricas** e otimizar conversão

## 📞 Suporte

Para dúvidas sobre hospedagem, integração ou personalização, consulte a documentação dos serviços:
- Vercel: https://vercel.com/docs
- Netlify: https://docs.netlify.com
- Zapier: https://zapier.com/help
- Brevo: https://developers.brevo.com

## 📄 Licença

Esta página foi criada especificamente para AMANDA LIBOAZ e a mentoria AUTHORITY CODE.

---

**Criado com ❤️ para transformar profissionais de HOF em Autoridades Incontestáveis**

