import { Logo } from "../components/Logo.jsx";
import { config, whatsappUrl } from "../config.js";
import PrivacyLinks from "./PrivacyLinks.jsx";
import { useConsent } from "./ConsentContext.jsx";

function LegalLayout({ title, intro, children }) {
  return (
    <div className="legal-page">
      <header className="legal-header">
        <div className="legal-header-inner">
          <Logo href="/" />
          <a href="/">Voltar ao início</a>
        </div>
      </header>
      <main className="legal-content" id="conteudo">
        <p className="legal-kicker">Viver de Cara Limpa · Privacidade</p>
        <h1>{title}</h1>
        <p className="legal-intro">{intro}</p>
        {children}
      </main>
      <footer className="legal-footer"><PrivacyLinks /></footer>
    </div>
  );
}

function PrivacyContact() {
  const email = config.privacyEmail;
  return (
    <p>
      Para fazer uma solicitação de privacidade,{" "}
      {email ? <a href={`mailto:${email}?subject=${encodeURIComponent("Solicitação de privacidade")}`}>escreva para {email}</a> : (
        <a href={whatsappUrl("Olá! Gostaria de fazer uma solicitação sobre privacidade e meus dados pessoais.")} target="_blank" rel="noopener noreferrer">
          envie uma solicitação pelo WhatsApp
        </a>
      )}. Evite enviar informações de saúde ou documentos na primeira mensagem.
    </p>
  );
}

export function PrivacyPage() {
  return (
    <LegalLayout title="Política de Privacidade" intro="Entenda quais informações podem ser tratadas ao visitar o site ou procurar orientação pelo WhatsApp.">
      <section>
        <h2>1. Quem é responsável</h2>
        <p>
          {config.privacyController
            ? <>O controlador informado para este site é <strong>{config.privacyController}</strong>.</>
            : <>O site é apresentado como Viver de Cara Limpa. A identificação formal do controlador ainda não foi informada nesta página. Você pode solicitá-la pelo canal abaixo.</>}
        </p>
        <PrivacyContact />
      </section>
      <section>
        <h2>2. Informações envolvidas na visita</h2>
        <p>
          O site apresenta conteúdo informativo. Nesta versão, não há formulário de cadastro ou campo para relatar
          condições de saúde. O navegador e a infraestrutura de hospedagem podem tratar dados técnicos necessários
          para entregar as páginas, como endereço IP, horário da solicitação e informações do navegador.
        </p>
        <p>
          A preferência de privacidade é guardada no armazenamento local do navegador. Com sua autorização, o
          navegador pode solicitar imagens ao Unsplash e fontes ao Google Fonts. Esses serviços recebem dados
          técnicos da conexão, como o endereço IP. Consulte a <a href="/politica-de-cookies">Política de Cookies</a> para
          gerenciar essas escolhas.
        </p>
      </section>
      <section>
        <h2>3. Contato pelo WhatsApp</h2>
        <p>
          Ao selecionar um botão de WhatsApp, você abre um serviço da Meta. O link pode incluir uma mensagem
          inicial pronta, que você pode revisar antes de enviar. Ao continuar, o WhatsApp trata dados conforme suas
          próprias condições e políticas. A equipe recebe as informações que você decidir enviar.
        </p>
        <p>
          O contato serve para responder ao pedido de orientação e fornecer informações sobre as opções de apoio.
          Abrir o WhatsApp não autoriza o uso de dados de saúde para outras finalidades.
        </p>
      </section>
      <section>
        <h2>4. Dados de saúde e dependência química</h2>
        <p>
          Informações sobre saúde e dependência química são dados pessoais sensíveis. Compartilhe apenas o
          necessário para o atendimento. Evite enviar laudos, documentos, diagnósticos ou relatos de terceiros sem
          necessidade. O tratamento de dados sensíveis exige uma hipótese prevista no artigo 11 da LGPD, como
          consentimento específico e destacado quando aplicável.
        </p>
        <p>
          Este site oferece orientação informativa. O consentimento para recursos externos não é consentimento para
          tratar dados de saúde. Se houver necessidade de encaminhamento a uma instituição, esclareça com a equipe
          quais dados seriam compartilhados e para qual finalidade antes de fornecê-los.
        </p>
      </section>
      <section>
        <h2>5. Finalidades e compartilhamento</h2>
        <p>
          Os dados técnicos são utilizados para disponibilizar o site e, quando autorizados, carregar os recursos
          externos escolhidos. As mensagens recebidas são utilizadas para responder ao contato solicitado. O
          consentimento autoriza o carregamento dos recursos opcionais, conforme o artigo 7º, I, da LGPD.
          Para responder ao contato, a base legal depende da finalidade e das circunstâncias do atendimento,
          conforme os artigos 7º e 11 da LGPD.
        </p>
        <p>
          Ao abrir links de terceiros, como WhatsApp ou uma busca no Google Maps, você passa a interagir com esses
          serviços. Os provedores podem tratar dados em outros países, conforme suas políticas e as regras aplicáveis.
          Não há integração de envio automático de mensagens a clínicas nesta versão.
        </p>
      </section>
      <section>
        <h2>6. Armazenamento, proteção e exclusão</h2>
        <p>
          Sua escolha fica no navegador até ser alterada ou apagada. Você pode removê-la nas configurações de dados
          do navegador. A hospedagem e os serviços externos podem manter registros segundo suas próprias
          configurações e políticas.
        </p>
        <p>
          O prazo de guarda das mensagens depende da finalidade do atendimento e de eventuais obrigações legais.
          Solicite informações sobre retenção ou a exclusão de dados pelo canal de privacidade. A exclusão pode
          estar sujeita às hipóteses de conservação previstas em lei.
        </p>
        <p>
          O site não oferece campos para inserir dados de saúde. Imagens e fontes externas ficam desativadas até sua
          escolha, e os links de contato usam mensagens iniciais sem detalhes sobre a sua saúde. Você decide o
          que enviar no WhatsApp. A equipe responsável deve adotar medidas proporcionais para proteger os dados
          que tratar e limitar o acesso ao necessário para o atendimento.
        </p>
      </section>
      <section>
        <h2>7. Seus direitos</h2>
        <p>
          Você pode solicitar confirmação do tratamento, acesso, correção, informações sobre compartilhamento,
          anonimização, bloqueio ou eliminação de dados nas situações previstas na LGPD. Também pode revogar
          consentimento, pedir portabilidade quando aplicável e se opor ao tratamento nas condições legais.
        </p>
        <p>
          Alguns pedidos podem exigir confirmação de identidade para evitar divulgação indevida. O controlador
          deve responder nos termos da legislação. Você também pode apresentar uma petição à
          {" "}<a href="https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados" target="_blank" rel="noopener noreferrer">ANPD</a>
          {" "}após procurar o controlador.
        </p>
        <PrivacyContact />
      </section>
      <section>
        <h2>8. Atualizações</h2>
        <p>Esta política pode ser atualizada quando as funcionalidades ou práticas de tratamento mudarem. Consulte esta página para conhecer a versão vigente.</p>
      </section>
    </LegalLayout>
  );
}

export function CookiesPage() {
  const { openSettings } = useConsent();
  return (
    <LegalLayout title="Política de Cookies" intro="Veja o que este site armazena e escolha se deseja carregar recursos externos.">
      <section>
        <h2>1. O que usamos</h2>
        <p>
          Cookies são pequenos arquivos que um site ou serviço pode armazenar no navegador. O código desta versão
          não cria cookies próprios. Para lembrar sua escolha, ele usa o armazenamento local do navegador.
          Esse registro não é enviado pelo site a um servidor.
        </p>
        <div className="legal-table-wrap">
          <table>
            <thead><tr><th>Recurso</th><th>Finalidade</th><th>Quando é usado</th></tr></thead>
            <tbody>
              <tr><td>Armazenamento local<br /><code>vdc-privacy-preferences</code></td><td>Guardar a escolha de imagens e fontes.</td><td>Depois que você salva uma escolha. Permanece até ser alterado ou apagado no navegador.</td></tr>
              <tr><td>Unsplash</td><td>Fornecer fotografias externas.</td><td>Somente se você permitir imagens externas.</td></tr>
              <tr><td>Google Fonts</td><td>Fornecer as fontes Inter e Fraunces.</td><td>Somente se você permitir fontes externas.</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section>
        <h2>2. Serviços de terceiros</h2>
        <p>
          Ao carregar recursos externos, seu navegador se conecta aos provedores indicados. Eles podem tratar
          dados técnicos e usar tecnologias próprias conforme suas políticas e configurações. O site não controla
          quais cookies esses serviços eventualmente utilizam nem seus prazos. Esta versão não inclui ferramentas
          de publicidade ou análise de audiência.
        </p>
        <ul>
          <li><a href="https://unsplash.com/privacy" target="_blank" rel="noopener noreferrer">Privacidade do Unsplash</a></li>
          <li><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacidade do Google</a></li>
        </ul>
        <p>
          WhatsApp e Google Maps são abertos por links quando você os seleciona. O funcionamento desses serviços
          fora do site segue as políticas de seus respectivos provedores.
        </p>
      </section>
      <section>
        <h2>3. Gerenciar ou retirar a escolha</h2>
        <p>
          Você pode aceitar todos os recursos, rejeitar os não essenciais ou escolher cada categoria. Rejeitar
          mantém as páginas e os links de contato disponíveis, com ilustrações locais e fontes do dispositivo.
          Para retirar a permissão, abra as preferências e desative as categorias desejadas.
        </p>
        <button className="consent-button consent-button-primary" type="button" onClick={openSettings}>Gerenciar preferências</button>
        <p>
          Também é possível apagar os dados deste site nas configurações do navegador. Isso remove a preferência
          salva e faz o aviso aparecer na próxima visita. Cookies eventualmente gravados por terceiros podem ser
          gerenciados nas configurações do navegador ou nos próprios serviços.
        </p>
      </section>
      <section>
        <h2>4. Mais informações</h2>
        <p>Consulte a <a href="/politica-de-privacidade">Política de Privacidade</a> para conhecer os direitos previstos na LGPD e os canais de contato.</p>
      </section>
    </LegalLayout>
  );
}
