import { example } from './chart-examples.js';
import { btn, buttons } from './dashboard-examples.js';
import { choose, input } from './commerce-examples.js';

export const panelPicker = (label, name, options, required = false) =>
  choose(label, options, `name="${name}"${required ? ' required' : ''}`);

export const panelText = (label, name) => `<label class="nexus-dashboard-field"><span>${label}</span>
  <textarea class="form-control" name="${name}" maxlength="240" rows="3" required></textarea></label>`;

export const panelCommand = (label, message, { skipValidation = false, change = '' } = {}) =>
  `<button type="submit" class="btn btn-outline-secondary" value="${message}"${skipValidation ? ' formnovalidate' : ''}${change ? ` data-command-change="${change}"` : ''}>${label}</button>`;

export function panelForm(body, commands) {
  return `<form class="d-grid gap-2" data-panel-command-form>${body}${buttons(...commands)}
    <p class="nexus-dashboard-status mb-0" role="status" data-panel-command-status></p>
  </form>`;
}

export const panelPresets = (field, texts) => buttons(...texts.map(text =>
  btn(text, `data-panel-preset="${field}" data-panel-text="${text}"`)));

const actions = (...args) => example('AV-M081', ...args);
const simple = (label, result) => panelCommand(label, result, { skipValidation: true });
const messageForm = (label, presets, commands) => panelForm(panelPresets('message', presets) + panelText(label, 'message'), commands);
const group = (label, name, options) => `<fieldset class="d-grid gap-1"><legend class="h6">${label}</legend>${options.map(option =>
  `<label><input class="form-check-input" type="checkbox" name="${name}" value="${option}"> ${option}</label>`).join('')}</fieldset>`;
const decision = text => `<p class="mb-0 fw-semibold" data-panel-decision>${text}</p>`;

const actionExamples = [
  actions('G1/revisao', 'Decisão sobre a revisão', 'Aprove a capa de exemplo ou registre o que deve mudar.',
    'solicitar-mudanca aprovar-ficticiamente', panelForm(decision('Capa Aurora · Aguardando decisão') + panelText('Mudança solicitada', 'revision'), [
      panelCommand('Solicitar mudança', 'Mudança solicitada em: {revision}', { change: 'Em revisão' }),
      panelCommand('Aprovar capa', 'Capa fictícia aprovada.', { skipValidation: true, change: 'Aprovada' }),
    ])),
  actions('G2/custo', 'Aprovação de custo', 'Aprove ou rejeite a despesa de fotografia de R$ 1.200,00.',
    'rejeitar aprovar-ficticiamente', panelForm(decision('Despesa pendente'), [
      panelCommand('Rejeitar custo', 'Custo fictício rejeitado.', { change: 'Despesa rejeitada' }),
      panelCommand('Aprovar custo', 'Custo fictício aprovado.', { change: 'Despesa aprovada' }),
    ])),
  actions('G3/ausencia', 'Cobertura de ausência', 'Defina quem cobre o estúdio no dia 18 ou recuse a solicitação.',
    'escolher-substituto recusar aprovar', panelForm(decision('Ausência aguardando decisão') +
      panelPicker('Substituto', 'replacement', ['Ana Lima', 'Bruno Vieira', 'Camila Moura'], true), [
      panelCommand('Recusar ausência', 'Solicitação fictícia recusada.', { skipValidation: true, change: 'Recusada' }),
      panelCommand('Aprovar ausência', 'Ausência aprovada em demonstração. Cobertura: {replacement}.', { change: 'Aprovada' }),
    ])),
  actions('G4/mensagem', 'Mensagem com respostas sugeridas', 'Escolha uma resposta ou edite sua própria mensagem.',
    'tres-respostas-sugeridas texto-livre enviar-e-concluir-ficticiamente', messageForm('Resposta da conversa', [
      'Recebi os arquivos.', 'Confirmo o prazo.', 'Vou revisar a proposta.',
    ], [panelCommand('Enviar e concluir', 'Conversa de exemplo concluída. Resposta: {message}')])),
  actions('G5/mencao', 'Tratamento de menção', 'Resolva a menção do projeto Aurora ou responda no painel.',
    'resolver enviar-resposta-sugerida', panelForm(decision('Menção aberta') + panelText('Resposta à menção', 'message') +
      panelPresets('message', ['Vou conferir os anexos.']), [
      panelCommand('Resolver menção', 'Menção de exemplo resolvida.', { skipValidation: true, change: 'Resolvida' }),
      panelCommand('Enviar resposta à menção', 'Resposta fictícia enviada: {message}', { change: 'Respondida' }),
    ])),
  actions('G6/atribuicao', 'Atribuição com disponibilidade', 'Considere a ocupação antes de selecionar um responsável.',
    'tres-opcoes-com-ocupacao adiar atribuir-ficticiamente', panelForm(panelPicker('Pessoa responsável', 'assignee',
      ['Ana Lima · 60% ocupada', 'Bruno Vieira · 85% ocupado', 'Camila Moura · 45% ocupada'], true), [
      simple('Adiar atribuição', 'Atribuição adiada.'),
      panelCommand('Atribuir tarefa', 'Tarefa de exemplo atribuída a {assignee}.'),
    ])),
  actions('G7/agenda', 'Reserva de horário', 'Escolha uma janela para a reunião de revisão.',
    'tres-horarios cancelar-reuniao reservar-horario', panelForm(decision('Reunião sem horário') +
      panelPicker('Horário da revisão', 'slot', ['10h', '14h', '16h'], true), [
      panelCommand('Cancelar reunião', 'Reunião fictícia cancelada.', { skipValidation: true, change: 'Cancelada' }),
      panelCommand('Reservar horário', 'Horário reservado nesta demonstração: {slot}.', { change: 'Horário reservado' }),
    ])),
  actions('G8/conflito', 'Solução de conflito de agenda', 'Troque a pessoa responsável ou mova o compromisso para outra janela.',
    'trocar-responsavel mover-compromisso', panelForm(panelPicker('Responsável alternativo', 'owner', ['Camila Moura', 'Ana Lima']) +
      panelPicker('Nova janela', 'slot', ['Quinta às 14h', 'Sexta às 10h']), [
      panelCommand('Trocar responsável', 'Responsável de exemplo: {owner}.'),
      panelCommand('Mover compromisso', 'Compromisso movido para: {slot}.'),
    ])),
  actions('G9/fatura', 'Ações sobre a fatura', 'Atualize o estado da fatura ou simule o envio de um lembrete.',
    'marcar-paga enviar-lembrete-simulado', panelForm(decision('Fatura FT-212 · Pendente'), [
      panelCommand('Marcar como paga', 'Fatura fictícia marcada como paga.', { change: 'Fatura FT-212 · Paga' }),
      panelCommand('Enviar lembrete da fatura', 'Lembrete simulado para a fatura FT-212.'),
    ])),
  actions('G10/pagamento', 'Agendamento de pagamento', 'Escolha uma data de exemplo ou simule o pagamento imediato.',
    'agendar pagar-em-demonstracao', panelForm(decision('Pagamento pendente') +
      input('Data do pagamento fictício', 'type="date" name="date" required'), [
      panelCommand('Agendar pagamento', 'Pagamento fictício agendado para {date}.', { change: 'Agendado' }),
      panelCommand('Pagar em demonstração', 'Pagamento simulado.', { skipValidation: true, change: 'Pago em demonstração' }),
    ])),
  actions('G11/renovacao', 'Renovação do plano do estúdio', 'Escolha o número de vagas para a renovação fictícia.',
    'cinco-vagas seis-vagas oito-vagas renovar', panelForm(panelPicker('Vagas na renovação', 'seats', ['5 vagas', '6 vagas', '8 vagas']), [
      panelCommand('Renovar plano', 'Plano de exemplo renovado com {seats}.'),
    ])),
  actions('G12/confirmacao', 'Confirmação de exclusão', 'Digite AURORA para excluir o projeto fictício. O arquivamento pode ser escolhido diretamente.',
    'digitar-confirmacao arquivar excluir-projeto-ficticio', panelForm(decision('Projeto Aurora · Ativo') +
      input('Confirmação do projeto', 'name="confirmation" pattern="AURORA" required'), [
      panelCommand('Arquivar projeto', 'Projeto fictício arquivado.', { skipValidation: true, change: 'Projeto Aurora · Arquivado' }),
      panelCommand('Excluir projeto fictício', 'Projeto fictício excluído da lista.', { change: 'Projeto Aurora · Excluído' }),
    ])),
  actions('G13/arquivamento', 'Decisão de arquivamento', 'Mantenha ou arquive o lote de materiais da revisão.',
    'manter arquivar', panelForm(decision('Materiais ativos'), [
      panelCommand('Manter materiais', 'Materiais mantidos na coleção de exemplo.', { change: 'Materiais ativos' }),
      panelCommand('Arquivar materiais', 'Materiais fictícios arquivados.', { change: 'Materiais arquivados' }),
    ])),
  actions('G14/arquivos', 'Ações em lote sobre arquivos', 'Selecione arquivos e aplique a ação à seleção.',
    'cinco-arquivos excluir compartilhar mover', panelForm(group('Arquivos da revisão', 'files',
      ['Capa.webp', 'Cronograma.pdf', 'Proposta.pdf', 'Roteiro.txt', 'Créditos.txt']), [
      panelCommand('Excluir selecionados', 'Arquivos fictícios excluídos: {files}', { change: 'remove-files' }),
      panelCommand('Compartilhar selecionados', 'Compartilhamento simulado: {files}', { change: 'mark-files' }),
      panelCommand('Mover selecionados', 'Arquivos fictícios movidos: {files}', { change: 'mark-files' }),
    ]), 'full'),
  actions('G15/configuracao', 'Configuração inicial do estúdio', 'Simule as integrações e avance na configuração.',
    'conectar-conta-ficticia convidar cadastrar-cliente ocultar continuar', panelForm(
      `<div data-panel-config>${group('Etapas da configuração', 'setup', ['Conectar conta fictícia', 'Convidar equipe', 'Cadastrar cliente fictício'])}</div>`,
      [panelCommand('Ocultar configuração', 'Configuração de exemplo oculta.', { change: 'toggle-config' }),
        panelCommand('Continuar configuração', '{setupCount} de 3 etapas sinalizadas.')]), 'full'),
  actions('G16/preferencia', 'Preferência de resumo semanal', 'Escolha se a demonstração mostra um resumo semanal.',
    'agora-nao ativar-em-demonstracao', panelForm(decision('Resumo semanal desativado'), [
      panelCommand('Agora não', 'Resumo semanal adiado.', { change: 'Resumo semanal desativado' }),
      panelCommand('Ativar resumo', 'Resumo semanal ativado nesta demonstração.', { change: 'Resumo semanal ativado' }),
    ])),
];

export const actionPanelFamily = {
  id: 'paineis-com-acoes', route: '/catalogo/componentes/paineis-de-conteudo/acoes', title: 'Painéis com ações',
  description: 'Execute decisões e operações demonstrativas no próprio painel.', examples: actionExamples,
  layout: 'prototype-grid', wrapper: 'nexus-widgets', modules: ['widgets'],
};
