export type FaqEntry = { q: string; a: string };

export const FAQ_ITEMS: FaqEntry[] = [
  {
    q: "O que é o Quov?",
    a: "Quov é uma camada de anonimato sobre o Pix. Você compartilha uma chave pública ou um apelido e recebe transferências sem expor seu nome, CPF ou conta bancária. Quem paga também não precisa se identificar para o destinatário.",
  },
  {
    q: "Minhas transferências são realmente anônimas?",
    a: "Para a contraparte, sim — ela vê apenas seu apelido (ex.: veiled-fern-09), nunca seu nome ou CPF. Por exigência legal, o Quov conhece sua identidade internamente e mantém registros de KYC pelo prazo previsto em lei.",
  },
  {
    q: "Qual é a taxa?",
    a: "R$ 0,50 fixo por pagamento enviado. Receber é gratuito. Saques para sua própria conta bancária via Pix também são gratuitos.",
  },
  {
    q: "Quanto tempo leva um saque?",
    a: "Saques são processados em até 1 dia útil. Você pode cancelar um pedido enquanto ele estiver com status pendente. Quando concluído, o valor cai na chave Pix informada.",
  },
  {
    q: "Posso cancelar ou estornar um pagamento?",
    a: "Não. Transferências Pix são finais e irreversíveis assim que confirmadas. Confira a chave pública ou o apelido do destinatário antes de enviar.",
  },
  {
    q: "Perdi o acesso à minha conta. E agora?",
    a: "Use “Esqueci minha senha” na tela de login para receber um link por e-mail. Se o e-mail cadastrado também não estiver acessível, entre em contato pelo suporte abaixo com um documento válido.",
  },
  {
    q: "O que acontece quando eu regenero minha chave pública?",
    a: "A chave antiga deixa de funcionar imediatamente. QR codes salvos por terceiros param de resolver, mas seu histórico de transações fica intacto. Seu apelido continua o mesmo, a menos que você o altere.",
  },
  {
    q: "Existe limite de envio ou recebimento?",
    a: "Os mesmos limites do Pix se aplicam, definidos pelo Banco Central e pela sua instituição. Limites diurnos e noturnos podem ser ajustados dentro de Configurações.",
  },
  {
    q: "O Quov é um banco?",
    a: "Não. Quov é uma camada sobre o Pix e não mantém seu dinheiro por mais tempo do que o necessário para rotear a transferência. Para guardar saldo, use sua conta bancária e saque quando precisar.",
  },
];
