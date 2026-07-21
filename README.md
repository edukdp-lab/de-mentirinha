# De Mentirinha

Protótipo de "tela inicial de mentirinha" — uma home screen falsa com apps-paródia que simulam delivery, compras, feed social, swipe de paquera e chat, sem nenhuma transação, dado ou mensagem real. Inspirado nos "dopamine sites" da Coreia do Sul, adaptado pro Brasil.

## O que tem aqui

- **Tela inicial** com grade de apps, widget de "resumo do dia" e ícones de preenchimento (só visual)
- **QuaseChega** — delivery falso, com carrinho, checkout e rastreamento de entregador que nunca chega de verdade
- **Carrinho Cheio** — marketplace falso, pagamento que é "recusado pelo bolso"
- **Rolagem Infinita** — feed com scroll infinito de posts gerados, like funcional (só visual)
- **Quase Match** — swipe de paquera com match aleatório que "desconecta" na hora
- **Tá Digitando** — chat onde a outra pessoa fica digitando pra sempre
- Aviso de paródia na primeira visita (modal) e selo fixo no topo da tela

Tudo em HTML/CSS/JS puro (sem build, sem framework, sem dependências) e configurado como PWA — dá pra "Adicionar à tela de início" no celular e o ícone aparece junto dos apps de verdade.

## Como rodar local

Só precisa de um servidor estático (não abre direto com duplo clique por causa do service worker). Com Python instalado:

```bash
cd de-mentirinha
python3 -m http.server 8080
```

Depois abre `http://localhost:8080` no navegador do celular (mesma rede Wi-Fi) ou no Chrome do computador com DevTools em modo mobile.

## Como publicar (deploy)

**Opção mais simples — Vercel:**
1. Crie uma conta em vercel.com (pode logar com GitHub)
2. Arraste a pasta `de-mentirinha` direto na tela de novo projeto (ou suba pra um repositório no GitHub e importe)
3. Não precisa configurar build command nem framework — é site estático
4. Pronto, fica em `seu-projeto.vercel.app`

**Alternativa — Netlify:** mesma ideia, arrasta a pasta em app.netlify.com/drop e já gera o link.

Depois de publicado, troque o domínio gratuito por um domínio próprio se quiser (tipo `dementirinha.com.br`) direto no painel da Vercel/Netlify.

## Próximos passos sugeridos

- Trocar os emojis dos ícones por ilustrações próprias (evita parecer genérico e fortalece a marca)
- Adicionar Supabase Realtime pra mostrar "X pessoas fingindo agora" em tempo real — é o gancho mais forte do trend original
- Gravar a tela usando o app e postar como Reels/Shorts pra tentar viralizar, igual o criador original do FoodNeverComes fez
- Revisar nomes/ícones com um olhar de "isso poderia ser confundido com a marca real?" antes de divulgar
