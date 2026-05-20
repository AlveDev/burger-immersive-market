
Trabalho grande — vou dividir em 6 frentes e entregar tudo seguindo o design atual (ember/charcoal/glass). Antes de começar tenho 3 dúvidas rápidas, e depois sigo direto.

## 1. Personalização MHouse Burguer
- Trocar logo/nome/cores pelo branding real (puxando do Instadelivery via scrape inicial)
- Substituir cardápio por dados reais do iFood/Instadelivery (nomes, ingredientes, preços)
- Atualizar endereço, telefone, WhatsApp, horários de funcionamento no rodapé, header e página de configurações do admin
- Gerar mockups premium dos lanches reais com IA (mesmo estilo float 3D atual)

## 2. Catálogo 360° imersivo (upgrade do SwipeCatalog)
- Substituir a imagem estática por um visualizador 360° estilo Google Maps Street View
- Gesture: arrastar dedo/mouse rotaciona o produto em torno do eixo Y (e leve tilt no X)
- Implementação: sequência de 24–36 frames pré-renderizados por hambúrguer (gerados por IA em ângulos), trocados conforme o drag — sem WebGL, leve, mobile-first
- Indicador visual circular "360°" + dica "arraste para girar"
- Mantém o swipe lateral (esquerda/direita = pass/like) usando swipe vertical OU long-press para entrar no modo rotação — vou ajustar a UX pra não conflitar

## 3. Página de produto clicável
- Hoje o card abre detalhes no /produto/$id, mas falta o clique direto. Vou:
  - Tornar cards do `MenuGrid` e do `SwipeCatalog` clicáveis → navegam para `/produto/$id`
  - Manter o "Quero" do swipe como ação rápida de add ao carrinho

## 4. Refatoração para migração Firebase
Reestruturar para isolar 100% do data layer:
```
src/
  services/        ← interface pública (chamada pelos componentes)
    auth.service.ts
    orders.service.ts
    menu.service.ts
    customers.service.ts
    drivers.service.ts
    reviews.service.ts
    settings.service.ts
  data/
    adapters/
      mock.adapter.ts      ← implementação atual (Zustand/localStorage)
      firebase.adapter.ts  ← STUB pronto com TODOs e exemplos comentados de Firestore/Auth
    types.ts               ← contratos compartilhados
  config/
    data-source.ts         ← seleciona adapter via env: VITE_DATA_SOURCE=mock|firebase
```
- Componentes NUNCA importam Zustand diretamente — sempre via `services/*`
- Adicionar `firebase.adapter.ts` com esqueleto de funções (`getMenu`, `placeOrder`, `subscribeToOrders` etc.) usando Firestore SDK comentado, pronto pra preencher
- README curto `MIGRATION.md` explicando como trocar pra Firebase em 4 passos

## 5. Frete por CEP + Configurações do admin
- Aba **Configurações** ganha: raio máximo (km), valor base, valor por km, lista de bairros com taxa fixa, CEP da loja
- Página de produto e checkout: input de CEP → consulta ViaCEP (gratuito, sem chave) → calcula distância haversine do CEP da loja → aplica regra
- Tudo via `settings.service.ts` (fácil migrar pra Firestore depois)

## 6. Checkout completo + pagamento simulado
- Step de pagamento com 3 modais ricos:
  - **Pix**: QR code gerado (placeholder), código copia-e-cola, contador 5min, botão "Já paguei" → confirma
  - **Cartão**: form com bandeira detectada, validação Luhn, parcelamento, animação de processamento
  - **Dinheiro**: campo "troco para R$" 
- Após confirmação: tela de **recibo** bonita (imprimível) + redireciona pro tracking

## 7. Rastreamento no mapa (Em rota)
- Página `/pedido/$id` ganha mapa quando status = "Em rota"
- Vou usar **Leaflet + OpenStreetMap** (zero chave de API, gratuito, leve) — alternativa ao Google Maps que exige connector
- Simulação: motoboy se move da loja até o cliente em ~60s com animação suave
- Card flutuante: nome do motoboy, moto, placa, ETA, botão ligar/WhatsApp

## 8. RBAC + Log de auditoria no admin
- Roles: `super_admin`, `gerente`, `cozinha`, `atendente`
- Cada aba do admin checa permissão; itens sem acesso ficam ocultos no menu
- Tela **Configurações → Usuários & Permissões** pra gerenciar
- Tela **Configurações → Log de Ações** lista quem fez o quê e quando (mudou status de pedido, editou cardápio, etc.) — gravado via `audit.service.ts`

## 9. Modo apresentação `/demo`
- Rota dedicada em tela cheia com tour guiado em 6 cenas:
  1. Cliente abre catálogo 360°
  2. Cliente entra na página do produto e adiciona ao carrinho
  3. Cliente faz checkout (Pix)
  4. Pedido cai no admin (KDS pisca)
  5. Cozinha marca pronto → admin atribui motoboy
  6. Motoboy aceita e sai pra entrega (mapa anima) → cliente vê chegando
- Controles: ◀ ▶ Pausar | Auto-play 5s por cena | tecla espaço
- Visual: cada cena em viewport mock (iPhone pra cliente/motoboy, desktop pro admin), overlays explicativos curtos

## 10. Polimento mobile
- Auditoria do SwipeCatalog (gesture funcionando, sem zoom acidental), CartDrawer (altura, safe-area-inset), painel motoboy (botões grandes, status switch)
- Touch targets ≥44px, scroll-lock no modal de pagamento

---

## Detalhes técnicos

- **360° rendering**: pré-gerar 24 frames por burger via imagegen com prompts incrementais ("burger rotated X degrees") — armazenar em `src/assets/burgers/{id}/frame-NN.jpg`. Componente `<Product360 />` faz preload e troca frame por delta do drag.
- **Mapa**: `leaflet` + `react-leaflet` (instalar via bun add). Tile provider OSM. Marker customizado (moto) animado com `requestAnimationFrame`.
- **Service layer**: cada `*.service.ts` exporta funções tipadas; o adapter ativo vem de `getAdapter()` em `config/data-source.ts`. Subscriptions (orders em tempo real) usam pattern observer pra ficar drop-in pro `onSnapshot` do Firestore.
- **RBAC**: hook `usePermission('orders.write')` + componente `<Can permission="...">`. Permissions matrix em `src/lib/permissions.ts`.

---

## Antes de começar, 3 perguntas:
</plan>
