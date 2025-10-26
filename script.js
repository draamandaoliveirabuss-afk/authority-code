// ==========================================
// SCRIPT DE CAPTAÇÃO E INTEGRAÇÃO
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('formCaptacao');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmit();
        });
    }
});

// ==========================================
// FUNÇÃO DE ENVIO DO FORMULÁRIO
// ==========================================

function handleFormSubmit() {
    const form = document.getElementById('formCaptacao');
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const whatsapp = document.getElementById('whatsapp').value.trim();
    const cidade = document.getElementById('cidade').value.trim();
    const termos = document.querySelector('input[name="termos"]').checked;

    // Validação básica
    if (!nome || !email || !whatsapp || !cidade) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }

    if (!termos) {
        alert('Por favor, aceite os termos para continuar.');
        return;
    }

    // Validação de email
    if (!isValidEmail(email)) {
        alert('Por favor, insira um email válido.');
        return;
    }

    // Validação de WhatsApp
    if (!isValidWhatsApp(whatsapp)) {
        alert('Por favor, insira um WhatsApp válido.');
        return;
    }

    // Dados do formulário
    const formData = {
        nome: nome,
        email: email,
        whatsapp: whatsapp,
        cidade: cidade,
        data: new Date().toLocaleString('pt-BR'),
        origem: 'Landing Page AUTHORITY CODE'
    };

    // Enviar dados (ver instruções abaixo)
    sendFormData(formData);

    // Limpar formulário
    form.reset();

    // Mostrar mensagem de sucesso
    showSuccessMessage();
}

// ==========================================
// VALIDAÇÃO DE EMAIL
// ==========================================

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ==========================================
// VALIDAÇÃO DE WHATSAPP
// ==========================================

function isValidWhatsApp(whatsapp) {
    // Remove caracteres não numéricos
    const cleaned = whatsapp.replace(/\D/g, '');
    // Verifica se tem pelo menos 10 dígitos (Brasil)
    return cleaned.length >= 10;
}

// ==========================================
// ENVIO DE DADOS DO FORMULÁRIO
// ==========================================

function sendFormData(formData) {
    // OPÇÃO 1: Enviar para um servidor backend
    // Descomente e configure a URL do seu servidor
    /*
    fetch('/api/captacao', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        console.log('Sucesso:', data);
    })
    .catch((error) => {
        console.error('Erro:', error);
    });
    */

    // OPÇÃO 2: Integração com Zapier (Recomendado para simplicidade)
    // 1. Crie um webhook no Zapier (https://zapier.com)
    // 2. Configure para receber dados POST
    // 3. Configure ações: enviar email + enviar WhatsApp
    // 4. Substitua a URL abaixo pela URL do seu webhook Zapier
    
    const zapierWebhookUrl = 'https://hooks.zapier.com/hooks/catch/YOUR_ZAPIER_ID/YOUR_ZAPIER_KEY/';
    
    // Descomente para usar Zapier:
    /*
    fetch(zapierWebhookUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    })
    .then(response => console.log('Dados enviados para Zapier'))
    .catch((error) => console.error('Erro ao enviar para Zapier:', error));
    */

    // OPÇÃO 3: Integração com Brevo/Sendinblue (Email Marketing)
    // Descomente e configure com sua API key
    /*
    const breevoApiKey = 'YOUR_BREVO_API_KEY';
    
    fetch('https://api.brevo.com/v3/contacts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'api-key': breevoApiKey
        },
        body: JSON.stringify({
            email: formData.email,
            attributes: {
                NOME: formData.nome,
                WHATSAPP: formData.whatsapp,
                CIDADE: formData.cidade
            },
            listIds: [2] // ID da sua lista no Brevo
        })
    })
    .then(response => console.log('Contato adicionado ao Brevo'))
    .catch((error) => console.error('Erro ao adicionar contato:', error));
    */

    // OPÇÃO 4: Armazenar localmente (para testes)
    // Salva os dados no localStorage do navegador
    const leads = JSON.parse(localStorage.getItem('authority_code_leads')) || [];
    leads.push(formData);
    localStorage.setItem('authority_code_leads', JSON.stringify(leads));
    console.log('Lead armazenado localmente:', formData);

    // Log dos dados (para debug)
    console.log('Dados do formulário:', formData);
}

// ==========================================
// MENSAGEM DE SUCESSO
// ==========================================

function showSuccessMessage() {
    // Criar elemento de mensagem
    const message = document.createElement('div');
    message.className = 'success-message';
    message.innerHTML = `
        <div class="success-content">
            <h3>✓ Inscrição Realizada com Sucesso!</h3>
            <p>Você receberá as instruções de acesso em breve no seu email e WhatsApp.</p>
            <p style="font-size: 0.9rem; margin-top: 15px; opacity: 0.8;">
                Verifique sua caixa de spam se não receber o email em alguns minutos.
            </p>
        </div>
    `;

    // Adicionar estilos
    const style = document.createElement('style');
    style.textContent = `
        .success-message {
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #4CAF50;
            color: white;
            padding: 20px 30px;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            z-index: 9999;
            animation: slideIn 0.3s ease;
        }

        .success-content h3 {
            margin: 0 0 10px 0;
            font-size: 1.2rem;
        }

        .success-content p {
            margin: 0;
            font-size: 0.95rem;
        }

        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @media (max-width: 768px) {
            .success-message {
                left: 20px;
                right: 20px;
                top: auto;
                bottom: 20px;
            }
        }
    `;
    document.head.appendChild(style);

    // Adicionar mensagem ao DOM
    document.body.appendChild(message);

    // Remover mensagem após 5 segundos
    setTimeout(() => {
        message.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            message.remove();
        }, 300);
    }, 5000);

    // Scroll para o topo
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================
// INTEGRAÇÃO COM WHATSAPP
// ==========================================

// Função para gerar link de WhatsApp
function generateWhatsAppLink(numero, mensagem) {
    // Remove caracteres não numéricos
    const cleaned = numero.replace(/\D/g, '');
    
    // Adiciona código do país se não tiver (55 = Brasil)
    const whatsappNumber = cleaned.length === 11 ? '55' + cleaned : cleaned;
    
    // Codifica a mensagem
    const encodedMessage = encodeURIComponent(mensagem);
    
    // Retorna link do WhatsApp
    return `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
}

// ==========================================
// ANALYTICS E RASTREAMENTO
// ==========================================

// Função para rastrear cliques no CTA
function trackCTAClick(ctaName) {
    console.log('CTA clicado:', ctaName);
    
    // Se você usa Google Analytics, descomente:
    /*
    if (window.gtag) {
        gtag('event', 'cta_click', {
            'cta_name': ctaName,
            'timestamp': new Date().toISOString()
        });
    }
    */
}

// Adicionar rastreamento aos botões CTA
document.addEventListener('DOMContentLoaded', function() {
    const ctaButtons = document.querySelectorAll('.btn-primary');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            trackCTAClick(this.textContent);
        });
    });
});

// ==========================================
// SMOOTH SCROLL
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==========================================
// EXPORTAR LEADS (Para Debug)
// ==========================================

function exportLeads() {
    const leads = JSON.parse(localStorage.getItem('authority_code_leads')) || [];
    console.table(leads);
    
    // Copiar para clipboard
    const leadsJSON = JSON.stringify(leads, null, 2);
    navigator.clipboard.writeText(leadsJSON).then(() => {
        console.log('Leads copiados para clipboard');
    });
}

// Comando para exportar: exportLeads() no console do navegador

