# Viver de Cara Limpa

Site institucional em React e Vite, com conteúdo informativo e links de orientação pelo WhatsApp.

## Executar

```bash
npm install
cp .env.example .env
npm run dev
```

Para gerar a versão de produção e verificar o comportamento de privacidade

```bash
npm run build
npm run test:privacy
npm run preview
```

A saída de produção fica em `dist/`. O build gera páginas HTML com metadados para as rotas públicas e atualiza o sitemap. A configuração do Netlify publica `dist/`.

## Privacidade e cookies

As páginas ficam em `/politica-de-privacidade` e `/politica-de-cookies`. O aviso aparece enquanto não houver escolha salva. A pessoa pode aceitar, rejeitar ou escolher separadamente imagens do Unsplash e fontes do Google Fonts. As solicitações desses recursos são feitas após a permissão. Sem ela, são usadas ilustrações locais e fontes do dispositivo. O botão **Preferências de cookies** no rodapé permite alterar ou retirar a escolha.

O código não cria cookies próprios e não inclui ferramentas de publicidade ou análise de audiência. A escolha fica no `localStorage` sob a chave `vdc-privacy-preferences` até ser alterada ou removida. A escolha não apaga dados que um serviço externo já tenha recebido. Serviços externos podem usar tecnologias próprias conforme suas políticas.

Os links do WhatsApp são acionados pela pessoa e abrem uma mensagem editável. O site não recebe relatos de saúde por formulário. As mensagens iniciais não indicam uma condição de saúde específica. Os links de localização abrem uma busca no Google Maps quando selecionados.

O teste `test:privacy` verifica as nove rotas, os estados iniciais e de recusa, a validação da preferência salva e a disponibilização das imagens externas após permissão. As interações do atendimento e os procedimentos internos da organização ficam fora do alcance desse teste.

## Dados oficiais

Preencha as variáveis no arquivo `.env` local e no ambiente de produção. Os valores devem ser confirmados pela organização.

| Variável | Uso |
|---|---|
| `VITE_WHATSAPP_NUMBER` | Número oficial com país e DDD. Se vazio, o site mantém o número existente no código. |
| `VITE_PHONE_DISPLAY` | Telefone exibido no site, se informado. |
| `VITE_EMAIL` | E-mail institucional, se informado. |
| `VITE_PRIVACY_CONTROLLER` | Identificação formal do controlador exibida na política. |
| `VITE_PRIVACY_EMAIL` | E-mail oficial para direitos de privacidade. Se vazio, usa `VITE_EMAIL` e, na ausência dele, o link de WhatsApp. |
| `VITE_ADDRESS` | Localização da organização, se informada. |
| `VITE_SITE_URL` | Origem HTTPS do domínio público para metadados e sitemap. |

## Antes de publicar

- Confirmar a identidade do controlador, o número de WhatsApp e o canal responsável por atender solicitações de titulares.
- Confirmar com a organização as finalidades, bases legais, prazos de guarda, medidas de proteção e eventuais encaminhamentos de dados de saúde no atendimento. Ajustar a política às práticas efetivas.
- Confirmar a hospedagem, seus registros e os fornecedores em uso. Verificar a versão publicada e atualizar as políticas se houver novos serviços, formulários ou cookies.
- Submeter a política à revisão jurídica e os textos informativos à revisão do responsável técnico de saúde.
- Se novos recursos opcionais forem adicionados, condicioná-los à escolha correspondente e atualizar as preferências e a política.

Referências oficiais

- [Lei nº 13.709/2018](https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm)
- [ANPD — Guia Orientativo sobre Cookies e Proteção de Dados Pessoais](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/processo-guia-orientativo-cookies-e-protecao-de-dados-pessoais.pdf)
- [ANPD — Direitos dos titulares](https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados-1/direito-dos-titulares)

## Estrutura

- `src/privacy/` contém as páginas, o aviso, as preferências e a exibição condicional de imagens.
- `src/components/` contém as páginas e os componentes do site.
- `src/data/` contém os textos e a lista local de clínicas.
- `public/images/` contém as ilustrações locais.
- `scripts/` contém a geração de metadados e o teste de privacidade.

A lista de clínicas está vazia até que a organização cadastre informações reais e verificadas em `src/data/clinics.js`.
