# Integração com Zapier - Guia Completo

Este guia mostra como integrar a página AUTHORITY CODE com Zapier para automação de email e WhatsApp.

## 📋 O que é Zapier?

Zapier é uma plataforma que conecta aplicações sem código. Você pode:
- Receber dados do formulário
- Enviar emails automaticamente
- Enviar mensagens WhatsApp
- Salvar em planilhas Google
- Integrar com CRM
- E muito mais!

## 🔧 Passo a Passo

### 1. Criar Conta no Zapier

1. Acesse https://zapier.com
2. Clique em "Sign Up"
3. Crie uma conta com seu email
4. Verifique seu email

### 2. Criar um Novo Zap

1. Clique em "Create" > "Zap"
2. Você verá a tela de criar um novo Zap

### 3. Configurar o Trigger (Gatilho)

**Passo 1: Escolher App**
- Procure por "Webhooks by Zapier"
- Clique em "Webhooks by Zapier"

**Passo 2: Escolher Trigger**
- Selecione "Catch Raw Hook"
- Clique em "Continue"

**Passo 3: Copiar URL do Webhook**
- Zapier vai gerar uma URL como:
  ```
  https://hooks.zapier.com/hooks/catch/1234567/abcdefgh/
  ```
- **Copie esta URL** - você vai precisar dela!

### 4. Testar o Webhook

1. Clique em "Test Trigger"
2. Você pode preencher o formulário da página ou fazer um teste manual
3. Zapier vai receber os dados

### 5. Configurar Ação 1: Enviar Email

**Passo 1: Adicionar Ação**
1. Clique em "+" para adicionar uma ação
2. Procure por "Gmail" ou "Brevo" ou "SendGrid"
3. Selecione o serviço de email

**Passo 2: Conectar Conta**
- Autorize Zapier a acessar sua conta de email

**Passo 3: Configurar Email**
- **Para:** `{email}` (campo do formulário)
- **Assunto:** "Bem-vindo à AUTHORITY CODE! 🚀"
- **Corpo:**
```
Olá {nome},

Obrigada por se inscrever na AUTHORITY CODE!

Você está a apenas um passo de transformar sua vida profissional e se tornar uma Autoridade Incontestável no mercado de Harmonização Facial e Estética.

📌 Próximos Passos:
1. Verifique seu WhatsApp para receber mais informações
2. Assista ao vídeo de boas-vindas (link será enviado)
3. Confirme sua inscrição respondendo nossa mensagem

🎁 Seus Bônus Exclusivos:
✓ Sessão Individual de Coaching (R$ 1.500)
✓ Diagnóstico 5D + 4 Roteiros Personalizados (R$ 2.000)
✓ Acesso ao Grupo Exclusivo por 1 Ano

Qualquer dúvida, responda este email ou envie uma mensagem no WhatsApp.

Com entusiasmo,
AMANDA LIBOAZ
Mentora de Autoridades em HOF e Estética

---
Cidade: {cidade}
Data da Inscrição: {data}
```

### 6. Configurar Ação 2: Enviar WhatsApp

**Opção A: Usando Twilio (Mais Profissional)**

1. Procure por "Twilio"
2. Conecte sua conta Twilio
3. Configure:
   - **Para:** `{whatsapp}`
   - **Mensagem:**
```
Olá {nome}! 👋

Bem-vinda à AUTHORITY CODE! 🚀

Você se inscreveu com sucesso! Agora você tem acesso exclusivo aos 3 Bônus de Ação Imediata:

✓ Sessão Individual de Coaching (R$ 1.500)
✓ Diagnóstico 5D + 4 Roteiros (R$ 2.000)
✓ Grupo Exclusivo por 1 Ano

Clique aqui para confirmar sua inscrição:
[LINK DE CONFIRMAÇÃO]

Dúvidas? Responda este WhatsApp!

AMANDA LIBOAZ
```

**Opção B: Usando Mensageria (Mais Simples)**

1. Procure por "Mensageria" ou "WhatsApp Business API"
2. Configure conforme as instruções

**Opção C: Link Direto (Sem Automação)**

Se não quiser automação, a página gera um link automático:
```
https://wa.me/55{whatsapp}?text=Olá%20{nome}%20...
```

### 7. Configurar Ação 3: Salvar em Planilha Google (Opcional)

1. Procure por "Google Sheets"
2. Conecte sua conta Google
3. Crie uma planilha para leads
4. Configure as colunas:
   - Nome
   - Email
   - WhatsApp
   - Cidade
   - Data

### 8. Publicar o Zap

1. Clique em "Publish"
2. Seu Zap está ativo!

### 9. Integrar na Página

1. Abra o arquivo `js/script.js`
2. Procure por:
```javascript
const zapierWebhookUrl = 'https://hooks.zapier.com/hooks/catch/YOUR_ZAPIER_ID/YOUR_ZAPIER_KEY/';
```

3. Substitua pela sua URL do Zapier:
```javascript
const zapierWebhookUrl = 'https://hooks.zapier.com/hooks/catch/1234567/abcdefgh/';
```

4. Descomente o código de envio:
```javascript
fetch(zapierWebhookUrl, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData)
})
.then(response => console.log('Dados enviados para Zapier'))
.catch((error) => console.error('Erro ao enviar para Zapier:', error));
```

5. Salve o arquivo

## 📊 Estrutura dos Dados Enviados

Quando alguém preenche o formulário, Zapier recebe:

```json
{
    "nome": "Amanda Oliveira",
    "email": "amanda@email.com",
    "whatsapp": "(11) 99999-9999",
    "cidade": "São Paulo, SP",
    "data": "26/10/2025 14:30:45",
    "origem": "Landing Page AUTHORITY CODE"
}
```

## 🧪 Testar a Integração

1. Preencha o formulário na página
2. Verifique se recebeu o email
3. Verifique se recebeu a mensagem WhatsApp
4. Verifique a planilha Google (se configurada)

## 🔐 Segurança

**Importante:** Sua URL do Zapier é como uma senha. Não a compartilhe publicamente!

Se alguém descobrir sua URL, pode enviar dados falsos. Para maior segurança:
1. Use validação no Zapier
2. Configure autenticação
3. Monitore leads suspeitos

## 💡 Dicas Avançadas

### Criar Fluxo de Automação Completo

1. **Trigger:** Formulário preenchido
2. **Ação 1:** Enviar email de boas-vindas
3. **Ação 2:** Enviar WhatsApp com link de webinar
4. **Ação 3:** Adicionar a lista de email marketing
5. **Ação 4:** Salvar em CRM
6. **Ação 5:** Criar tarefa para follow-up

### Segmentar Leads por Cidade

Use "Filter" no Zapier para:
- Enviar mensagens diferentes por região
- Agendar follow-up específico
- Rastrear conversão por cidade

### Integrar com CRM

Conecte com:
- Pipedrive
- HubSpot
- Salesforce
- Agendor

## 📞 Suporte Zapier

- Documentação: https://zapier.com/help
- Chat de suporte: https://zapier.com/contact
- Comunidade: https://zapier.com/community

## ✅ Checklist de Integração

- [ ] Criar conta no Zapier
- [ ] Criar Zap com Webhook
- [ ] Copiar URL do Zapier
- [ ] Configurar ação de email
- [ ] Configurar ação de WhatsApp
- [ ] Testar com dados de teste
- [ ] Adicionar URL ao arquivo `js/script.js`
- [ ] Descomente o código de envio
- [ ] Testar novamente na página ao vivo
- [ ] Monitorar leads recebidos

---

**Pronto! Agora você tem automação completa de captação de leads! 🚀**

