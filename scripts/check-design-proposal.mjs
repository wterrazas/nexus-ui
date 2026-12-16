import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';
import { pathToFileURL } from 'node:url';
import { chromium, firefox, expect } from '@playwright/test';
import axe from 'axe-core';
import { routes } from '../apps/design-proposal/samples.js';
import { prototypeFamilies } from '../apps/design-proposal/prototype-examples.js';
import { componentFamilies } from '../apps/design-proposal/component-examples.js';
import { createProposalServer } from './serve-design-proposal.mjs';

const offlineDownloads = process.argv.includes('--offline-downloads');
const downloadOrigin = 'https://nexus-exemplos.invalid';

function isStandalone(page) {
  return page.url().startsWith('file:') || new URL(page.url()).origin === downloadOrigin;
}

const server = createProposalServer().listen(0, '127.0.0.1');
await once(server, 'listening');
const origin = 'http://127.0.0.1:' + server.address().port;
let browser;
let firefoxBrowser;
let downloadsDirectory;
const { alertas, dialogos, abas, sanfona, etiquetas } = componentFamilies;
const menus = componentFamilies.menus;
const drawers = componentFamilies['painel-lateral'];
const pagination = componentFamilies['paginacao-e-caminho'];
const disclosures = componentFamilies['conteudo-expansivel'];
const notices = componentFamilies['avisos-temporarios'];
const navbar = componentFamilies['barra-de-navegacao'];
const lists = componentFamilies.listas;
const loading = componentFamilies.carregamento;
const { carrossel, rodape, progresso } = componentFamilies;
const presentation = [carrossel, rodape, progresso];
const { botoes, tipografia } = componentFamilies;
const hints = componentFamilies['dicas-contextuais'];
const interfaceFamilies = [botoes, hints, tipografia];
const { avatares } = componentFamilies;
const blocking = componentFamilies['bloqueio-contextual'];
const movement = componentFamilies['arrastar-e-soltar'];
const interactionFamilies = [avatares, blocking, movement];
const mediaPlayer = componentFamilies['reproducao-de-midia'];
const scrolling = componentFamilies.rolagem;
const starRating = componentFamilies['avaliacao-por-estrelas'];
const widgetFamilies = [mediaPlayer, scrolling, starRating];
const confirmations = componentFamilies.confirmacoes;
const separators = componentFamilies.separadores;
const timelines = componentFamilies['linha-do-tempo'];
const sequenceFamilies = [confirmations, separators, timelines];
const wideTimeline = componentFamilies['linha-do-tempo-ampla'];
const guidedTour = componentFamilies['orientacao-guiada'];
const treeNavigation = componentFamilies.arvore;
const guidedFamilies = [wideTimeline, guidedTour, treeNavigation];
const { utilitarios, contorno, preenchidos } = componentFamilies;
const utilityFamilies = [utilitarios, contorno, preenchidos];
const fontAwesome = componentFamilies['font-awesome'];
const inputFamily = prototypeFamilies.find(family => family.id === 'entradas');
const selectFamily = componentFamilies.selecao;
const controlsFamilies = [fontAwesome, inputFamily, selectFamily];
const choices = componentFamilies.opcoes;
const customChoices = componentFamilies['opcoes-personalizadas'];
const editors = componentFamilies.editores;
const selectionFamilies = [choices, customChoices, editors];
const switches = componentFamilies.alternadores;
const auxiliary = componentFamilies.auxiliares;
const dateControls = componentFamilies.datas;
const extrasFamilies = [switches, auxiliary, dateControls];
const ranges = componentFamilies.intervalos;
const upload = componentFamilies.anexos;
const vertical = componentFamilies.vertical;
const workflowFamilies = [ranges, upload, vertical];
const horizontalLayout = componentFamilies.horizontal;
const fixedLayout = componentFamilies['acoes-fixas'];
const numberedSteps = componentFamilies.numerado;
const layoutFamilies = [horizontalLayout, fixedLayout, numberedSteps];
const iconSteps = componentFamilies['com-icones'];
const verticalSteps = componentFamilies['etapas-verticais'];
const validation = componentFamilies.validacao;
const stepFamilies = [iconSteps, verticalSteps, validation];
const basicTables = prototypeFamilies[0];
const clientTables = componentFamilies['tabelas-interativas-basicas'];
const filteredTables = componentFamilies['tabelas-filtros'];
const tableFamilies = [basicTables, clientTables, filteredTables];
const groupedTables = componentFamilies['tabelas-agrupamento'];
const editableTables = componentFamilies['tabelas-edicao'];
const exportingTables = componentFamilies['tabelas-extensoes'];
const advancedTableFamilies = [groupedTables, editableTables, exportingTables];
const lineCharts = prototypeFamilies.find(family => family.id === 'linhas-e-areas');
const barCharts = componentFamilies['barras-e-colunas'];
const sectorCharts = componentFamilies['pizza-e-donut'];
const chartFamilies = [lineCharts, barCharts, sectorCharts];
const radarCharts = componentFamilies.radar;
const mixedCharts = componentFamilies['graficos-combinados'];
const sparkCharts = componentFamilies.minigraficos;
const advancedChartFamilies = [radarCharts, mixedCharts, sparkCharts];
const maps = componentFamilies['mapas-interativos'];
const overviewDashboard = componentFamilies['visao-geral'];
const operationsDashboard = componentFamilies['painel-operacional'];
const projectsDashboard = componentFamilies['painel-de-projetos'];
const dashboardFamilies = [overviewDashboard, operationsDashboard, projectsDashboard];
const indicatorDashboard = componentFamilies['painel-de-indicadores'];
const categoriesPage = componentFamilies.categorias;
const productPage = componentFamilies['novo-produto'];
const commerceFamilies = [indicatorDashboard, categoriesPage, productPage];
const productListPage = componentFamilies['lista-de-produtos'];
const productGridPage = componentFamilies['grade-de-produtos'];
const projectGridPage = componentFamilies['grade-de-projetos'];
const recordFamilies = [productListPage, productGridPage, projectGridPage];
const transactionsPage = componentFamilies.transacoes;
const transactionDetailPage = componentFamilies['detalhe-da-transacao'];
const sellersPage = componentFamilies.vendedores;
const transactionFamilies = [transactionsPage, transactionDetailPage, sellersPage];
const sellerDetailPage = componentFamilies['detalhe-do-vendedor'];
const reviewsPage = componentFamilies.avaliacoes;
const mailPage = componentFamilies.correio;
const sellerMailFamilies = [sellerDetailPage, reviewsPage, mailPage];
const filePage = componentFamilies.arquivos;
const posPage = componentFamilies.vendas;
const chatPage = componentFamilies.conversas;
const applicationFamilies = [filePage, posPage, chatPage];
const publicationsPage = componentFamilies.publicacoes;
const agendaPage = componentFamilies.agenda;
const registryPage = componentFamilies['consulta-de-registros'];
const planningFamilies = [publicationsPage, agendaPage, registryPage];
const registrationPage = componentFamilies['formulario-de-cadastro'];
const membersPage = componentFamilies['lista-de-usuarios'];
const accountPage = componentFamilies['conta-do-usuario'];
const accountFamilies = [registrationPage, membersPage, accountPage];
const securityPage = componentFamilies['seguranca-do-usuario'];
const billingPage = componentFamilies['cobranca-e-planos-do-usuario'];
const notificationPage = componentFamilies['notificacoes-do-usuario'];
const userSettingsFamilies = [securityPage, billingPage, notificationPage];
const connectionsPage = componentFamilies['conexoes-do-usuario'];
const profilePage = componentFamilies.perfil;
const teamsPage = componentFamilies.equipes;
const communityFamilies = [connectionsPage, profilePage, teamsPage];
const personalProjectsPage = componentFamilies['projetos-do-perfil'];
const personalContactsPage = componentFamilies['conexoes-do-perfil'];
const personalAccountPage = componentFamilies['minha-conta'];
const personalProfileFamilies = [personalProjectsPage, personalContactsPage, personalAccountPage];
const ownSecurityPage = componentFamilies['seguranca-da-conta'];
const ownBillingPage = componentFamilies['cobranca-e-planos'];
const ownNotificationsPage = componentFamilies['preferencias-de-notificacao'];
const personalSettingsFamilies = [ownSecurityPage, ownBillingPage, ownNotificationsPage];
const ownConnectionsPage = componentFamilies['conexoes-da-conta'];
const guidedProfilePage = componentFamilies['editar-perfil'];
const guidedPasswordPage = componentFamilies['alterar-senha'];
const personalWorkflowFamilies = [ownConnectionsPage, guidedProfilePage, guidedPasswordPage];
const articleListPage = componentFamilies['lista-de-artigos'];
const articlePage = componentFamilies['pagina-de-artigo'];
const articleEditorPage = componentFamilies['editor-de-artigo'];
const articleFamilies = [articleListPage, articlePage, articleEditorPage];
const missingPage = componentFamilies['pagina-de-erro'];
const maintenancePage = componentFamilies.manutencao;
const comingSoonPage = componentFamilies['em-breve'];
const serviceStateFamilies = [missingPage, maintenancePage, comingSoonPage];
const restrictedPage = componentFamilies['acesso-restrito'];
const faqPage = componentFamilies['perguntas-frequentes'];
const pricingPage = componentFamilies['planos-e-precos'];
const helpPricingFamilies = [restrictedPage, faqPage, pricingPage];
const invoiceListPage = componentFamilies['lista-de-faturas'];
const invoicePreviewPage = componentFamilies['previa-da-fatura'];
const invoiceEditPage = componentFamilies['editar-fatura'];
const invoiceFamilies = [invoiceListPage, invoicePreviewPage, invoiceEditPage];
const newInvoicePage = componentFamilies['nova-fatura'];
const loginPage = componentFamilies.entrar;
const signupPage = componentFamilies['cadastro-de-conta'];
const invoiceAuthFamilies = [newInvoicePage, loginPage, signupPage];
const verifyEmailPage = componentFamilies['verificacao-de-email'];
const resetPasswordPage = componentFamilies['redefinicao-de-senha'];
const recoverPasswordPage = componentFamilies['recuperacao-de-senha'];
const authRecoveryFamilies = [verifyEmailPage, resetPasswordPage, recoverPasswordPage];
const twoStepPage = componentFamilies['duas-etapas'];
const checkoutPage = componentFamilies['finalizacao-de-pedido'];
const listingPage = componentFamilies['anuncio-de-imovel'];
const checkoutListingFamilies = [twoStepPage, checkoutPage, listingPage];
const dealPage = componentFamilies['nova-negociacao'];
const contextDialogsPage = componentFamilies['dialogos-em-contexto'];
const basicsPage = componentFamilies['paineis-basicos'];
const contextPanelFamilies = [dealPage, contextDialogsPage, basicsPage];
const advancedPanelsPage = componentFamilies['paineis-avancados'];
const statisticalPanelsPage = componentFamilies['paineis-estatisticos'];
const analyticalPanelsPage = componentFamilies['paineis-analiticos'];
const actionPanelsPage = componentFamilies['paineis-com-acoes'];
const finalPanelFamilies = [advancedPanelsPage, statisticalPanelsPage, analyticalPanelsPage, actionPanelsPage];
const downloadableFamilies = [...Object.values(componentFamilies), ...prototypeFamilies];
const componentRoutes = downloadableFamilies.map(family => family.route);
const navigationManifest = JSON.parse(await readFile(new URL('../docs/design/catalog-navigation.json', import.meta.url), 'utf8'));
const contract = JSON.parse(await readFile(new URL('../docs/benchmark/visual-contract.json', import.meta.url), 'utf8'));
const rules = Object.fromEntries(contract.rules.map(rule => [rule.id, rule]));
const rgb = hex => 'rgb(' + hex.slice(1).match(/../g).map(channel => parseInt(channel, 16)).join(', ') + ')';

async function checkConfirmations(page, audit) {
  const opener = page.getByRole('button', { name: 'Excluir projeto fictício' });
  await opener.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Excluir projeto fictício' });
  await expect(dialog.getByRole('button', { name: 'Cancelar' })).toBeFocused();
  if (audit) await audit();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
  await opener.press('Enter');
  await dialog.getByRole('button', { name: 'Excluir projeto' }).click();
  await expect(page.getByText('Exclusão simulada.', { exact: true })).toBeVisible();

  const rename = page.getByRole('button', { name: 'Renomear', exact: true });
  await rename.click();
  const name = page.getByLabel('Novo nome');
  await page.getByRole('button', { name: 'Salvar nome' }).click();
  await expect(name).toBeFocused();
  await name.fill('Central de testes');
  await name.press('Enter');
  await expect(page.getByText('Nome simulado: Central de testes')).toBeVisible();

  await page.getByRole('button', { name: 'Três etapas' }).click();
  await page.getByRole('button', { name: 'Continuar', exact: true }).click();
  await page.getByRole('button', { name: 'Continuar', exact: true }).click();
  await expect(page.getByText('3 de 3 · Concluir a simulação', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Concluir', exact: true }).click();
  await expect(page.getByText('Três etapas concluídas.', { exact: true })).toBeVisible();
}

async function checkSequences(page, family, audit) {
  if (family === confirmations) await checkConfirmations(page, audit);
  if (family === separators) {
    await page.getByText('Continuar por e-mail', { exact: true }).press('Enter');
    await expect(page.getByLabel('E-mail fictício')).toBeVisible();
    await expect(page.getByText('Mensagens ainda não lidas', { exact: true })).toBeVisible();
  }
  if (family === timelines) {
    await expect(page.locator('.nexus-sequence [aria-current="step"]')).toHaveCount(3);
    await expect(page.locator('.nexus-sequence-horizontal time')).toHaveCount(3);
  }
}

async function checkGuidedInteractions(page, family, audit) {
  if (family === wideTimeline) {
    const opener = page.getByRole('button', { name: 'Abrir linha do tempo em tela cheia' });
    await opener.press('Enter');
    const dialog = page.getByRole('dialog', { name: 'Linha do tempo da central de atendimento' });
    await expect(dialog.getByRole('button', { name: 'Fechar linha do tempo' })).toBeFocused();
    await dialog.getByRole('link', { name: 'Novembro' }).click();
    await expect(dialog.getByRole('heading', { name: 'Novembro' })).toBeFocused();
    if (audit) await audit();
    await page.keyboard.press('Escape');
    await expect(opener).toBeFocused();
    const history = page.locator('[data-nexus-chronology]');
    await history.getByLabel('Categoria').selectOption('milestone');
    await expect(history.getByRole('listitem')).toHaveCount(2);
    await expect(history.getByRole('listitem').first()).toContainText('Entrega aprovada');
    await history.getByLabel('Ordem temporal').selectOption('oldest');
    await expect(history.getByRole('listitem').first()).toContainText('Cronograma aprovado');
    const search = history.getByLabel('Buscar evento');
    await search.fill('COORDENACAO');
    await expect(history.getByRole('listitem')).toHaveCount(1);
    await search.fill('inexistente');
    await expect(history.getByRole('status')).toHaveText('Nenhum evento encontrado.');
    await search.clear();
    await page.getByRole('navigation', { name: 'Ir a um período' }).getByRole('link', { name: 'Dezembro' }).click();
    await expect(page.locator('#history-2026-12')).toBeFocused();
  }
  if (family === guidedTour) {
    const opener = page.getByRole('button', { name: 'Iniciar tour', exact: true });
    await opener.press('Enter');
    const panel = page.getByRole('region', { name: 'Orientação' });
    await expect(panel).toBeFocused();
    await expect(panel.locator('[data-guide-position]')).toHaveText('Etapa 1 de 4');
    await panel.getByRole('button', { name: 'Próxima etapa' }).click();
    await expect(panel.getByRole('heading', { name: 'Criar primeira fatura fictícia' })).toBeVisible();
    if (audit) await audit();
    await page.keyboard.press('Escape');
    await expect(opener).toBeFocused();
    await page.getByLabel('Modo do tour').selectOption('target');
    await page.getByRole('button', { name: 'Testar configurações' }).click();
    await page.getByRole('button', { name: 'Exportar', exact: true }).and(page.locator('[data-highlighted]')).click();
    await expect(panel.getByRole('heading', { name: 'Compartilhar' })).toBeVisible();
    await panel.getByRole('button', { name: 'Dispensar tour' }).click();
    await page.getByRole('button', { name: 'Abrir resumo de novidades' }).click();
    await panel.getByRole('button', { name: 'Concluir tour' }).click();
    await expect(page.getByText('Tour concluído.', { exact: true })).toBeVisible();
  }
  if (family === treeNavigation) {
    const file = page.getByRole('button', { name: 'Cronograma.pdf' });
    await page.getByRole('button', { name: 'Expandir tudo' }).press('Enter');
    await file.press('Enter');
    await expect(file).toHaveAttribute('aria-current', 'true');
    await page.getByRole('button', { name: 'Recolher tudo' }).click();
    await expect(file).toBeHidden();
    const parent = page.getByLabel('Todas as permissões de Clientes');
    const child = page.getByLabel('Consultar clientes');
    await parent.check();
    await expect(child).toBeChecked();
    await child.uncheck();
    await expect(parent).toHaveJSProperty('indeterminate', true);
    const search = page.getByRole('searchbox', { name: 'Buscar cliente ou projeto' });
    await search.fill('migracao ipe');
    await expect(page.getByRole('button', { name: 'Migração Ipê' })).toBeVisible();
    await expect(page.getByRole('list', { name: 'Clientes e projetos fictícios' }).getByText('Cliente Aurora')).toBeHidden();
    await search.clear();
    await expect(page.getByRole('button', { name: 'Migração Ipê' })).toBeHidden();
  }
}

async function checkUtilities(page, family, audit) {
  if (family === utilitarios) {
    const address = page.getByLabel('Endereço de atendimento');
    await page.getByRole('button', { name: 'Copiar endereço com ícone' }).press('Enter');
    await expect(page.locator('[data-nexus-copy] [role="status"]')).toHaveText(/atendimento@example\.com|valor selecionado/);
    await expect(address).toHaveValue('atendimento@example.com');
    await page.getByRole('button', { name: 'Iniciar contagem' }).click();
    await expect(page.locator('[data-counter-value]')).toHaveText('1.280');
    await expect(page.locator('[data-nexus-relative-time] time').first()).toHaveText('há 5 minutos');
    await expect(page.locator('[data-nexus-relative-time] time').first()).toHaveAttribute('datetime', /^\d{4}-/);
    await page.getByRole('button', { name: 'Expandir texto' }).press('Enter');
    await expect(page.locator('[data-full-text]')).toBeVisible();
    await page.getByRole('button', { name: 'Recolher texto' }).press('Enter');
    await expect(page.locator('[data-full-text]')).toBeHidden();
    await page.getByRole('radio', { name: 'Percentual' }).check();
    await expect(page.locator('[data-format-amount]')).toHaveText('42,5%');
    return;
  }
  const filled = family === preenchidos;
  const weight = filled ? 'ph-fill' : 'ph';
  const search = page.getByRole('searchbox', { name: 'Buscar ícones' });
  await expect(page.locator('[data-icon-id]')).toHaveCount(307);
  await search.fill(weight + ' ph-house');
  const copy = page.getByRole('button', { name: 'Copiar ' + weight + ' ph-house', exact: true });
  await expect(copy).toBeVisible();
  await expect(page.locator('[data-icon-section="category"]:visible')).toHaveCount(1);
  await expect(page.locator('[data-icon-section="demo"]:visible')).toHaveCount(0);
  const glyphs = await copy.locator('i').evaluate(async icon => {
    await document.fonts.ready;
    const pseudo = getComputedStyle(icon, '::before');
    return { content: pseudo.content, loaded: [...document.fonts].some(font =>
      font.family.replaceAll('"', '') === pseudo.fontFamily.replaceAll('"', '') && font.status === 'loaded') };
  });
  assert.ok(glyphs.loaded && !['normal', 'none', '""'].includes(glyphs.content));
  await copy.press('Enter');
  await expect(page.getByLabel('Classes selecionadas')).toHaveValue(weight + ' ph-house');
  await expect(page.locator('[data-copy-status]')).toHaveText(/Copiado:|valor selecionado/);
  if (audit) await audit();
  await search.fill('nexus-sem-resultados');
  await expect(page.locator('[data-icon-count]')).toHaveText('Nenhum ícone encontrado.');
  await search.clear();
  await expect(copy).toBeHidden();
  if (filled) {
    const bookmark = page.getByRole('button', { name: 'Marcar como favorito' });
    await bookmark.press('Enter');
    await expect(bookmark).toHaveAttribute('aria-pressed', 'true');
    await expect(bookmark.locator('i')).toHaveClass('ph-fill ph-bookmark');
    await bookmark.press('Enter');
    await expect(bookmark.locator('i')).toHaveClass('ph ph-bookmark');
  }
}

async function checkNewControls(page, family, audit) {
  if (family === fontAwesome) {
    const search = page.getByRole('searchbox', { name: 'Buscar ícones' });
    await expect(page.locator('[data-icon-id]')).toHaveCount(354);
    for (const classes of ['fa-solid fa-house', 'fa-regular fa-bell', 'fa-brands fa-github']) {
      await search.fill(classes);
      const result = page.getByRole('button', { name: 'Copiar ' + classes, exact: true });
      await expect(result).toBeVisible();
      assert.ok(await result.locator('i').evaluate(async icon => {
        await document.fonts.ready;
        const glyph = getComputedStyle(icon, '::before');
        return glyph.content !== 'none' && glyph.content !== 'normal' && document.fonts.check(
          glyph.fontWeight + ' 24px ' + glyph.fontFamily,
        );
      }));
      await result.press('Enter');
      await expect(page.getByLabel('Classes selecionadas')).toHaveValue(classes);
    }
    if (audit) await audit();
    await search.clear();
    await expect(page.locator('[data-icon-id]:visible')).toHaveCount(0);
  }
  if (family === inputFamily) {
    const password = page.getByLabel('Senha da demonstração', { exact: true });
    await password.fill('senha-ficticia');
    const toggle = page.getByRole('button', { name: 'Mostrar senha' });
    await toggle.press('Enter');
    await expect(password).toHaveAttribute('type', 'text');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await toggle.press('Space');
    await expect(password).toHaveAttribute('type', 'password');
    await expect(password).toHaveValue('senha-ficticia');
    const code = page.getByLabel('Código de referência');
    await page.getByRole('button', { name: 'Aplicar código' }).press('Enter');
    await expect(code).toBeFocused();
    await code.fill('NX204');
    await code.press('Enter');
    await expect(page.getByText('Código aplicado na demonstração: NX204.')).toBeVisible();
    await expect(page.getByLabel('Conta desabilitada')).toBeDisabled();
    await expect(page.getByLabel('E-mail inválido')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByLabel('Cliente', { exact: true })).toHaveAttribute('list', 'entry-clients');
  }
  if (family === selectFamily) {
    const search = page.getByRole('searchbox', { name: 'Buscar fuso' });
    const timezone = page.getByLabel('Fuso horário', { exact: true });
    await search.fill('sao paulo');
    await timezone.selectOption('São Paulo');
    await search.fill('sem-resultado');
    await expect(timezone).toBeDisabled();
    await search.clear();
    await expect(timezone).toBeEnabled();
    const city = page.getByLabel('Cidade', { exact: true });
    const country = page.getByLabel('País de origem', { exact: true });
    await expect(city).toBeDisabled();
    await country.selectOption('br');
    await city.selectOption('Recife');
    await country.selectOption('pt');
    await expect(city).toHaveValue('');
    await city.selectOption('Lisboa');
    await page.getByLabel('Colunas visíveis').selectOption(['Protocolo', 'Prazo']);
    await expect(page.getByLabel('Colunas visíveis')).toHaveValues(['Protocolo', 'Prazo']);
    await page.getByRole('checkbox', { name: 'Portal', exact: true }).check();
    await expect(page.getByText('Canais selecionados: Portal.', { exact: true })).toBeVisible();
    await page.getByLabel('Nova etiqueta').fill('Piloto');
    await page.getByRole('button', { name: 'Adicionar etiqueta' }).press('Enter');
    await expect(page.getByRole('button', { name: 'Remover etiqueta Piloto' })).toBeVisible();
  }
}

async function checkSelectionComponents(page, family, audit) {
  if (family === choices) {
    const all = page.getByRole('checkbox', { name: 'Selecionar todos os arquivos' });
    const logo = page.getByRole('checkbox', { name: 'Logotipo' });
    await logo.press('Space');
    await expect(all).toHaveJSProperty('indeterminate', true);
    await all.press('Space');
    await expect(all).toBeChecked();
    await expect(page.getByText('5 de 5 selecionados.')).toBeVisible();
    await all.press('Space');
    await expect(logo).not.toBeChecked();
    const row = page.getByRole('row', { name: 'Projetos' });
    await row.getByRole('checkbox', { name: 'Todas as permissões de Projetos' }).check();
    await expect(row.getByRole('checkbox', { name: 'Editar em Projetos' })).toBeChecked();
    await row.getByRole('checkbox', { name: 'Excluir em Projetos' }).uncheck();
    await expect(row.getByRole('checkbox', { name: 'Todas as permissões de Projetos' })).toHaveJSProperty('indeterminate', true);
    await expect(page.getByRole('checkbox', { name: 'Auditoria ativa (bloqueada)' })).toBeDisabled();
    const mode = page.getByRole('radio', { name: 'Lista', exact: true });
    await mode.press('ArrowDown');
    await expect(page.getByRole('radio', { name: 'Quadro', exact: true })).toBeChecked();
  }
  if (family === customChoices) {
    const storage = page.getByRole('group', { name: 'Capacidade', exact: true });
    await storage.getByRole('radio', { name: 'Intermediária 100 GB' }).press('Space');
    await expect(storage.getByRole('radio', { name: 'Intermediária 100 GB' })).toBeChecked();
    await storage.getByRole('radio', { name: 'Alta 500 GB' }).check();
    await expect(storage.getByRole('radio', { name: 'Intermediária 100 GB' })).not.toBeChecked();
    const reviewer = page.getByRole('group', { name: 'Revisores do projeto' });
    await reviewer.getByRole('checkbox', { name: 'Ana Lima Design' }).check();
    await reviewer.getByRole('checkbox', { name: 'Caio Costa Produto' }).check();
    await expect(reviewer.locator('input:checked')).toHaveCount(2);
    const template = page.getByRole('group', { name: 'Modelo inicial' });
    await template.getByRole('radio', { name: 'Campanha' }).check();
    const image = template.locator('img');
    assert.ok(await image.evaluate(node => node.complete && node.naturalWidth > 0));
  }
  if (family === editors) {
    const full = page.locator('[data-nexus-editor]').first();
    const area = full.getByRole('textbox', { name: 'Conteúdo da entrega' });
    await area.press('Control+a');
    await full.getByRole('button', { name: 'Negrito', exact: true }).click();
    await expect(area.locator('b, strong')).toContainText('Revise o plano');
    await full.getByRole('button', { name: 'Link', exact: true }).click();
    const url = full.getByLabel('Endereço do link');
    await url.fill('javascript:void(0)');
    await full.getByRole('button', { name: 'Inserir link' }).click();
    await expect(url).toBeVisible();
    await expect(url).toHaveJSProperty('validationMessage', 'Informe um endereço HTTP ou HTTPS completo.');
    await url.fill('https://example.com/revisao');
    await full.getByRole('button', { name: 'Inserir link' }).click();
    await expect(area.locator('a')).toHaveAttribute('href', 'https://example.com/revisao');
    const context = page.locator('[data-editor-contextual]');
    const controls = context.getByRole('group', { name: 'Formatação de trecho do briefing' });
    await expect(controls).toBeHidden();
    const excerpt = context.getByRole('textbox', { name: 'Trecho do briefing' });
    await excerpt.press('Control+a');
    await expect(controls).toBeVisible();
    if (audit) await audit();
    await excerpt.press('Tab');
    const contextualBold = controls.getByRole('button', { name: 'Negrito' });
    await expect(contextualBold).toBeFocused();
    await contextualBold.press('Enter');
    await expect(excerpt.locator('b, strong')).toContainText('Selecione um trecho');
    const comment = page.getByRole('textbox', { name: 'Comentário da revisão' });
    await comment.fill('Revisão simulada.');
    await page.getByRole('button', { name: 'Enviar comentário fictício' }).click();
    await expect(comment).toBeEmpty();
    await expect(page.getByText('Comentário enviado na demonstração.')).toBeVisible();
    await expect(page.getByRole('article', { name: 'Briefing publicado' }).locator('[contenteditable]')).toHaveCount(0);
  }
}

async function checkFieldExtras(page, family, audit) {
  if (family === switches) {
    const master = page.getByRole('switch', { name: 'Notificações por e-mail' });
    const mentions = page.getByRole('switch', { name: 'Menções', exact: true });
    await expect(mentions).toBeDisabled();
    await master.press('Space');
    await expect(mentions).toBeEnabled();
    await expect(mentions).toBeChecked();
    await master.press('Space');
    await expect(mentions).toBeDisabled();
    const twoFactors = page.getByRole('switch', { name: 'Dois fatores na demonstração' });
    await twoFactors.press('Space');
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('button', { name: 'Manter ativo' })).toBeFocused();
    if (audit) await audit();
    await page.keyboard.press('Escape');
    await expect(twoFactors).toBeChecked();
    await expect(twoFactors).toBeFocused();
    await twoFactors.press('Space');
    await dialog.getByRole('button', { name: 'Confirmar desativação' }).click();
    await expect(twoFactors).not.toBeChecked();
    await expect(twoFactors).toBeFocused();
  }
  if (family === auxiliary) {
    const count = page.getByRole('spinbutton', { name: 'Pessoas' });
    await count.fill('49');
    const increase = page.getByRole('button', { name: 'Aumentar pessoas' });
    await increase.press('Enter');
    await increase.press('Enter');
    await expect(count).toHaveValue('50');
    await page.getByRole('button', { name: 'Violeta', exact: true }).click();
    await expect(page.getByLabel('Cor hexadecimal')).toHaveValue('#7656ac');
    await page.getByLabel('Cor hexadecimal').fill('#123456');
    await expect(page.getByLabel('Cor personalizada')).toHaveValue('#123456');
    const firstDigit = page.getByRole('textbox', { name: 'Dígito 1', exact: true });
    await firstDigit.evaluate(el => {
      const clipboardData = new DataTransfer();
      clipboardData.setData('text/plain', '01 2345');
      el.dispatchEvent(new ClipboardEvent('paste', { clipboardData, bubbles: true, cancelable: true }));
    });
    await expect(firstDigit).toHaveValue('0');
    await expect(page.getByRole('textbox', { name: 'Dígito 6', exact: true })).toHaveValue('5');
    await page.getByRole('button', { name: 'Conferir código fictício' }).click();
    await expect(page.getByText('Código de demonstração preenchido.')).toBeVisible();
    const masked = page.getByLabel('Valor fictício', { exact: true });
    await page.getByRole('button', { name: 'Mostrar valor' }).click();
    await expect(masked).toHaveAttribute('type', 'text');
    await page.getByRole('button', { name: 'Gerar substituto' }).click();
    await expect(masked).toHaveValue(/^DEMO-[0-9A-F]{8}$/);
    const edit = page.getByRole('button', { name: 'Editar cliente' });
    await edit.press('Enter');
    await page.getByLabel('Novo valor de cliente').fill('Aurora Piloto');
    await page.getByRole('button', { name: 'Salvar', exact: true }).press('Enter');
    await expect(page.locator('[data-edit-value]').first()).toHaveText('Aurora Piloto');
    await expect(edit).toBeFocused();
    const signature = page.locator('[data-nexus-signature]');
    await signature.getByLabel('Nome fictício para assinatura').fill('Pessoa de Teste');
    const download = signature.getByRole('button', { name: 'Baixar PNG' });
    await expect(download).toBeEnabled();
    const [png] = await Promise.all([page.waitForEvent('download'), download.click()]);
    assert.equal(png.suggestedFilename(), 'assinatura-demonstracao.png');
    assert.equal((await readFile(await png.path())).subarray(1, 4).toString(), 'PNG');
    await signature.getByRole('button', { name: 'Limpar assinatura' }).click();
    await expect(download).toBeDisabled();
    const canvas = signature.getByRole('img');
    await canvas.scrollIntoViewIfNeeded();
    const box = await canvas.boundingBox();
    await page.mouse.move(box.x + 12, box.y + 12);
    await page.mouse.down();
    await page.mouse.move(box.x + 40, box.y + 24);
    await page.mouse.up();
    const undo = signature.getByRole('button', { name: 'Desfazer traço' });
    await expect(undo).toBeEnabled();
    await undo.click();
    await expect(download).toBeDisabled();
  }
  if (family === dateControls) {
    const start = page.getByLabel('Data inicial', { exact: true });
    const finish = page.getByLabel('Data final', { exact: true });
    await start.fill('2026-12-11');
    await finish.fill('2026-12-09');
    await expect(finish).toHaveJSProperty('validationMessage', 'A data final deve ser igual ou posterior à inicial.');
    await finish.fill('2026-12-12');
    await expect(page.getByText('Intervalo selecionado:', { exact: false }).filter({ visible: true })).toBeVisible();
    const weekday = page.getByLabel('Dia útil', { exact: true });
    await weekday.fill('2026-12-12');
    await expect(weekday).toHaveAttribute('aria-invalid', 'true');
    await weekday.fill('2026-12-11');
    await expect(page.getByText('Dia útil selecionado.', { exact: true })).toBeVisible();
    await page.getByLabel('Dia para a lista').fill('2026-12-11');
    await page.getByRole('button', { name: 'Adicionar dia' }).click();
    await page.getByRole('button', { name: 'Remover 11 de dezembro de 2026' }).click();
    await expect(page.getByLabel('Dia para a lista')).toBeFocused();
    await page.getByLabel('Mês do calendário').selectOption('1');
    await page.getByLabel('Ano do calendário').selectOption('2028');
    const leap = page.getByRole('button', { name: '29 de fevereiro de 2028' });
    await leap.press('Enter');
    await expect(leap).toHaveAttribute('aria-pressed', 'true');
  }
}

async function checkFormWorkflows(page, family, audit) {
  if (family === ranges) {
    const radius = page.getByRole('slider', { name: 'Raio de borda', exact: true });
    const field = page.getByRole('spinbutton', { name: 'Raio de borda em número' });
    await radius.press('ArrowUp');
    await expect(field).toHaveValue('13');
    await field.fill('24');
    await field.press('Tab');
    await expect(radius).toHaveValue('24');
    await expect(page.locator('.nexus-radius-preview')).toHaveCSS('border-top-left-radius', '24px');
    const lower = page.getByRole('spinbutton', { name: 'Limite inferior em número' });
    await lower.fill('95');
    await lower.press('Tab');
    await expect(lower).toHaveValue('80');
    await page.getByRole('button', { name: 'Predefinição voz' }).click();
    await expect(page.getByLabel('910 Hz', { exact: true })).toHaveValue('5');
    await page.getByRole('slider', { name: 'Orçamento atual' }).press('End');
    await expect(page.getByText('Acima do orçamento previsto')).toBeVisible();
  }
  if (family === upload) {
    const files = page.locator('[data-nexus-upload="list"]');
    await files.getByRole('button', { name: 'Adicionar exemplos' }).press('Enter');
    await expect(files.getByRole('button', { name: 'Remover relatorio.txt' })).toBeVisible();
    await files.getByRole('button', { name: 'Remover relatorio.txt' }).press('Enter');
    await expect(files.getByRole('button', { name: 'Remover checklist.csv' })).toBeFocused();
    await files.locator('[data-upload-drop]').evaluate(el => {
      const dataTransfer = new DataTransfer();
      dataTransfer.items.add(new File(['Conteúdo local'], 'arrastado.txt', { type: 'text/plain' }));
      el.dispatchEvent(new DragEvent('drop', { dataTransfer, bubbles: true, cancelable: true }));
    });
    await expect(files.getByText('arrastado.txt', { exact: true })).toBeVisible();
    const images = page.locator('[data-nexus-upload="images"]');
    await images.getByLabel('Selecionar imagens para a grade').setInputFiles({
      name: 'incorreto.txt', mimeType: 'text/plain', buffer: Buffer.from('texto'),
    });
    await expect(images.getByRole('status')).toContainText('1 recusado');
    await images.getByRole('button', { name: 'Adicionar exemplos' }).press('Enter');
    await expect(images.locator('img')).toHaveCount(2);
    await expect.poll(() => images.locator('img').first().evaluate(image => image.naturalWidth)).toBe(180);
    await page.getByLabel('Selecionar imagem de perfil').setInputFiles({
      name: 'perfil.png', mimeType: 'image/png', buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aT2kAAAAASUVORK5CYII=','base64'),
    });
    await expect(page.getByRole('img', { name: 'Prévia da imagem de perfil' })).toBeVisible();
    await page.getByRole('button', { name: 'Remover perfil.png' }).click();
    await expect(page.getByRole('img', { name: 'Prévia da imagem de perfil' })).toHaveCount(0);
    await page.getByRole('button', { name: 'Remover briefing.txt' }).click();
    await page.getByLabel('Mensagem fictícia').fill('Revisão fictícia concluída.');
    await page.getByRole('button', { name: 'Enviar mensagem fictícia' }).press('Enter');
    await expect(page.getByText('Mensagem fictícia enviada na demonstração.')).toBeVisible();
  }
  if (family === vertical) {
    const save = page.getByRole('button', { name: 'Salvar cadastro' });
    await save.press('Enter');
    const company = page.getByLabel('Nome da empresa');
    await expect(company).toBeFocused();
    await company.fill('Estúdio piloto');
    await page.getByLabel('E-mail da empresa').fill('piloto@example.com');
    await page.getByLabel('Endereço comercial').fill('Rua da Demonstração, 12');
    await save.press('Enter');
    await expect(page.getByText('Cadastro fictício validado.', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Limpar', exact: true }).press('Enter');
    await expect(company).toHaveValue('');
    const opener = page.getByRole('button', { name: 'Abrir convite' });
    await opener.press('Enter');
    const dialog = page.getByRole('dialog', { name: 'Convidar participante' });
    const email = dialog.getByLabel('E-mail do participante');
    await expect(email).toBeFocused();
    if (audit) await audit();
    await page.keyboard.press('Escape');
    await expect(opener).toBeFocused();
    await opener.press('Enter');
    await email.fill('participante@example.com');
    await dialog.getByRole('button', { name: 'Preparar convite' }).press('Enter');
    await expect(page.locator('[data-dialog-result]')).toHaveText('Convite fictício preparado.');
    await expect(opener).toBeFocused();
  }
}

async function checkFormLayouts(page, family, audit) {
  if (family === horizontalLayout) {
    const configuration = page.locator('form').filter({ has: page.getByLabel('E-mail de faturamento') });
    const name = configuration.getByLabel('Nome', { exact: true });
    const save = configuration.getByRole('button', { name: 'Salvar configuração' });
    await save.press('Enter');
    await expect(name).toBeFocused();
    await name.fill('Configuração fictícia');
    await configuration.getByLabel('E-mail de faturamento').fill('financeiro@example.com');
    await save.press('Enter');
    await expect(configuration.getByRole('status')).toHaveText('Configuração fictícia salva.');
    const edit = page.getByRole('button', { name: 'Editar dados' });
    await edit.press('Enter');
    const owner = page.getByLabel('Responsável', { exact: true });
    await expect(owner).toBeFocused();
    await owner.fill('Luiza Lima');
    await page.getByRole('button', { name: 'Cancelar edição' }).press('Enter');
    await expect(edit).toBeFocused();
    await edit.press('Enter');
    await expect(owner).toHaveValue('Ana Lima');
    await owner.fill('Luiza Lima');
    await page.getByRole('button', { name: 'Salvar dados' }).press('Enter');
    await expect(page.getByText('Luiza Lima', { exact: true })).toBeVisible();
    const rows = page.locator('[data-repeat-row]');
    await page.getByRole('button', { name: 'Adicionar linha' }).press('Enter');
    await expect(rows).toHaveCount(2);
    await expect(rows.last().getByLabel('Item')).toBeFocused();
    await rows.last().getByRole('button', { name: 'Remover linha' }).press('Enter');
    await expect(rows).toHaveCount(1);
    await expect(rows.first().getByRole('button', { name: 'Remover linha' })).toBeFocused();
  }
  if (family === fixedLayout) {
    const region = page.getByRole('region', { name: 'Área de edição do projeto' });
    const save = page.getByRole('button', { name: 'Salvar projeto' });
    const before = await save.boundingBox();
    assert.ok(before);
    assert.ok(await region.evaluate(element => { element.scrollTop = element.scrollHeight; return element.scrollTop > 0; }));
    const after = await save.boundingBox();
    assert.ok(after && Math.abs(after.y - before.y) < 1);
    await page.getByLabel('Nome do projeto', { exact: true }).fill('Projeto em edição');
    await page.getByLabel('Responsável pela edição').fill('Pedro Reis');
    await save.press('Enter');
    await expect(page.getByText('Projeto fictício salvo.', { exact: true })).toBeVisible();
    await page.getByLabel('Projeto para resumo').fill('Projeto piloto');
    await expect(page.getByRole('complementary', { name: 'Resumo da edição' })).toContainText('Projeto piloto');
    const wizard = page.locator('[data-nexus-wizard]');
    const name = wizard.getByLabel('Nome para o fluxo');
    await name.fill('Ana Reis');
    await wizard.getByRole('button', { name: 'Avançar' }).press('Enter');
    await expect(wizard.getByLabel('Contato para o fluxo')).toBeVisible();
    await wizard.getByRole('button', { name: 'Voltar' }).press('Enter');
    await expect(name).toHaveValue('Ana Reis');
  }
  if (family === numberedSteps) {
    const wizard = page.locator('[data-nexus-wizard]').first();
    const advance = wizard.getByRole('button', { name: 'Avançar' });
    const account = wizard.getByLabel('E-mail da conta fictícia');
    await advance.press('Enter');
    await expect(account).toBeFocused();
    await account.fill('piloto@example.com');
    await advance.press('Enter');
    await expect(wizard.locator('[aria-current="step"]')).toHaveText('2Dados pessoais');
    await wizard.getByLabel('Nome da pessoa').fill('Ana Lima');
    await wizard.getByRole('button', { name: 'Voltar' }).press('Enter');
    await expect(account).toHaveValue('piloto@example.com');
    await advance.press('Enter');
    await expect(wizard.getByLabel('Nome da pessoa')).toHaveValue('Ana Lima');
    await advance.press('Enter');
    await advance.press('Enter');
    await expect(wizard.locator('[data-wizard-value="wizard-profile"]')).toHaveText('Não preenchido');
    await expect(wizard.locator('[data-wizard-value="wizard-account"]')).toHaveText('piloto@example.com');
    await wizard.getByRole('button', { name: 'Concluir' }).press('Enter');
    await expect(wizard.getByRole('status')).toHaveText('Fluxo fictício concluído.');
    const open = page.getByRole('button', { name: 'Convidar equipe' });
    await open.press('Enter');
    const dialog = page.getByRole('dialog', { name: 'Convite de equipe fictícia' });
    const team = dialog.getByLabel('Nome da equipe fictícia');
    await expect(team).toBeFocused();
    if (audit) await audit();
    await team.fill('Equipe piloto');
    await dialog.getByRole('button', { name: 'Avançar' }).press('Enter');
    await dialog.getByRole('button', { name: 'Concluir' }).press('Enter');
    await expect(open).toBeFocused();
    await expect(page.locator('[data-dialog-result]')).toHaveText('Convite de equipe fictícia preparado.');
  }
}

async function checkFormSteps(page, family, audit) {
  if (family === iconSteps) {
    const wizard = page.locator('[data-nexus-wizard]').first();
    const advance = wizard.getByRole('button', { name: 'Avançar' });
    const campaign = wizard.getByLabel('Nome da campanha');
    await advance.press('Enter');
    await expect(campaign).toBeFocused();
    await expect(wizard.locator('[aria-current="step"]')).toHaveAttribute('data-step-state', 'invalid');
    await campaign.fill('Campanha piloto');
    await advance.press('Enter');
    await expect(wizard.locator('[aria-current="step"]')).toHaveText('Público');
    await wizard.getByLabel('Público da campanha').fill('Equipe interna');
    await advance.press('Enter');
    await wizard.getByLabel('Canal principal').fill('Portal');
    await advance.press('Enter');
    await expect(wizard.locator('[data-wizard-value="launch-channel"]')).toHaveText('Portal');
    await wizard.getByRole('button', { name: 'Concluir' }).press('Enter');
    await expect(wizard.getByRole('status')).toHaveText('Fluxo fictício concluído.');
  }
  if (family === verticalSteps) {
    const wizard = page.locator('[data-nexus-wizard]').first();
    const links = wizard.getByRole('list', { name: 'Etapas do fluxo' });
    await expect(links.getByRole('listitem')).toHaveCount(6);
    await wizard.getByLabel('Nome do estúdio fictício').fill('Estúdio piloto');
    await wizard.getByRole('button', { name: 'Avançar' }).press('Enter');
    await expect(wizard.locator('[data-wizard-panel]:visible legend')).toBeFocused();
    await expect(wizard.getByLabel('Pessoa responsável')).toBeVisible();
    await wizard.getByRole('button', { name: 'Voltar' }).press('Enter');
    await expect(wizard.getByLabel('Nome do estúdio fictício')).toHaveValue('Estúdio piloto');
    await expect(links.locator('[aria-current="step"]')).toContainText('Perfil');
  }
  if (family === validation) {
    const submit = page.getByRole('button', { name: 'Validar cadastro' });
    await submit.press('Enter');
    const email = page.getByLabel('E-mail do cadastro');
    await expect(email).toBeFocused();
    await expect(email).toHaveAttribute('aria-invalid', 'true');
    if (audit) await audit();
    await email.fill('teste@example.com');
    await page.getByLabel('Nome de usuário').fill('piloto_01');
    await page.getByLabel('Senha da demonstração').fill('ficticia123');
    const confirmation = page.getByLabel('Confirmação da senha');
    await confirmation.fill('outra123');
    await expect(page.getByText('As senhas precisam ser iguais.', { exact: true })).toBeVisible();
    await confirmation.fill('ficticia123');
    await page.getByRole('checkbox', { name: 'Aceitar os termos da demonstração' }).check();
    await submit.press('Enter');
    await expect(page.getByText('Dados fictícios validados.', { exact: true })).toBeVisible();
    const code = page.getByLabel('Código fictício', { exact: true });
    const verify = page.getByRole('button', { name: 'Verificar código' });
    const state = page.locator('[data-nexus-validation-states]');
    for (const [value, expected] of [['ocupado', 'error'], ['revisar', 'warning'], ['livre', 'success']]) {
      await code.fill(value);
      await verify.press('Enter');
      await expect(state).toHaveAttribute('data-validation-state', expected);
    }
    await page.getByLabel('Cliente para validação').selectOption('Estúdio Aurora');
    await page.getByRole('button', { name: 'Validar escolhas' }).press('Enter');
    await expect(page.getByText('Selecione pelo menos um canal.', { exact: true })).toBeVisible();
    await page.getByRole('checkbox', { name: 'Portal', exact: true }).check();
    await expect(page.getByText('Selecione pelo menos um canal.', { exact: true })).toHaveCount(0);
    await page.getByLabel('Faixa de orçamento (R$)').fill('999');
    await expect(page.getByText('Informe um valor entre 1000 e 15000.', { exact: true })).toBeVisible();
  }
}

async function checkCarousel(page, rtl = false) {
  const carousel = page.getByRole('region', { name: 'Etapas do projeto' });
  const next = carousel.getByRole('button', { name: 'Próximo' });
  await next.focus();
  await next.press(rtl ? 'ArrowLeft' : 'ArrowRight');
  await expect(carousel.getByRole('group', { name: '2 de 4: Planejamento' })).toBeVisible();
  await expect(next).toBeFocused();
  await expect(carousel.getByRole('button', { name: '2: Planejamento' })).toHaveAttribute('aria-current', 'true');
  await next.press('Enter');
  await expect(carousel.getByRole('group', { name: '3 de 4: Implementação' })).toBeVisible();
  await expect(carousel.locator('[data-slide]:visible')).toHaveCount(1);
}

async function checkFooter(page) {
  const size = page.getByLabel('Linhas por página');
  const pages = page.getByRole('navigation', { name: 'Páginas de solicitações' });
  const table = page.getByRole('table', { name: 'Solicitações em acompanhamento' });
  await expect(table.getByRole('row')).toHaveCount(6);
  await pages.getByRole('button', { name: 'Página 10', exact: true }).press('Enter');
  await expect(pages.getByRole('button', { name: 'Página 10', exact: true })).toBeFocused();
  await expect(table.getByRole('rowheader', { name: 'NX-346' })).toBeVisible();
  await size.selectOption('20');
  await expect(pages.getByRole('button', { name: 'Página 3', exact: true })).toHaveAttribute('aria-current', 'page');
  await size.selectOption('10');
  await pages.getByRole('button', { name: 'Página 1', exact: true }).click();
  await expect(table.getByRole('row')).toHaveCount(11);
  await size.selectOption('20');
  await expect(table.getByRole('row')).toHaveCount(21);
}

async function checkCarouselVariants(page, audit, rtl = false) {
  const region = name => page.getByRole('region', { name, exact: true });
  await checkCarousel(page, rtl);
  const illustrated = region('Etapas do projeto');
  for (const [index, name] of ['Pesquisa', 'Planejamento', 'Implementação', 'Acompanhamento'].entries()) {
    const control = illustrated.getByRole('button', { name: (index + 1) + ': ' + name, exact: true });
    await control.press('Enter');
    await expect(control).toHaveAttribute('aria-current', 'true');
    await expect(illustrated.getByRole('heading', { name, exact: true })).toBeVisible();
  }
  const photo = illustrated.locator('.nexus-carousel-photo').first();
  if (isStandalone(page)) await expect(photo).toHaveAttribute('src', /^data:image\/webp;base64,/);
  await expect.poll(() => photo.evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true);

  const thumbnails = region('Galeria do projeto');
  const controls = thumbnails.locator('[data-thumbnail]');
  await expect(controls).toHaveCount(4);
  for (const [index, title] of ['Pesquisa', 'Planejamento', 'Implementação', 'Acompanhamento'].entries()) {
    await controls.nth(index).press('Enter');
    await expect(controls.nth(index)).toHaveAttribute('aria-current', 'true');
    await expect(thumbnails.getByRole('heading', { name: title, exact: true })).toBeVisible();
  }
  const campaign = region('Atividades do piloto');
  for (const [index, text] of ['Revisar notas da pesquisa.', 'Confirmar datas com as equipes.', 'Registrar retorno do piloto.'].entries()) {
    await campaign.locator('[data-slide-to]').nth(index).press('Enter');
    await campaign.locator('[data-slide]:visible summary').press('Enter');
    await expect(campaign.getByText(text, { exact: true })).toBeVisible();
  }
  const below = region('Resumo das entregas');
  await below.getByRole('button', { name: 'Anterior' }).press('Enter');
  await expect(below.getByRole('group', { name: '3 de 3: Implementação' })).toBeVisible();
  await below.getByRole('button', { name: 'Próximo' }).press('Enter');
  await expect(below.getByRole('group', { name: '1 de 3: Pesquisa' })).toBeVisible();

  const automatic = region('Visão geral do projeto');
  const slide = automatic.locator('[data-slide]:visible');
  const rotation = automatic.locator('[data-carousel-rotation]');
  const previous = automatic.getByRole('button', { name: 'Anterior' });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await previous.focus();
  await expect(rotation).toHaveText('Iniciar reprodução');
  const selected = await slide.getAttribute('aria-label');
  await page.clock.runFor(5100);
  await expect(slide).toHaveAttribute('aria-label', selected);
  await rotation.press('Enter');
  await expect(rotation).toHaveText('Pausar reprodução');
  await expect(automatic.locator('[data-carousel-status]')).toHaveAttribute('aria-live', 'off');
  await automatic.hover();
  await page.clock.runFor(5100);
  await expect(slide).toHaveAttribute('aria-label', selected);
  await page.mouse.move(0, 0);
  await page.clock.runFor(5100);
  await expect(slide).not.toHaveAttribute('aria-label', selected);
  await rotation.click();
  await expect(rotation).toHaveText('Iniciar reprodução');
  await expect(automatic.locator('[data-carousel-status]')).toHaveAttribute('aria-live', 'polite');

  const fadeStarted = await previous.evaluate(button => {
    button.click();
    return !!button.closest('[data-nexus-carousel]').querySelector('.nexus-carousel-outgoing');
  });
  assert.ok(fadeStarted);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await previous.press('Enter');
  await expect(automatic.locator('.nexus-carousel-outgoing')).toHaveCount(0);
  await audit(page);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
}

async function checkCarouselMountWithFocus(page) {
  const state = await page.locator('[data-carousel-autoplay]').evaluate(async sample => {
    const { mountPresentation } = await import('/modules/presentation.js');
    const root = document.createElement('div');
    const carousel = sample.cloneNode(true);
    carousel.dataset.carouselInterval = '1000';
    root.append(carousel);
    document.body.append(root);
    const control = carousel.querySelector('[data-slide-step]');
    control.focus();
    const initial = carousel.querySelector('[data-slide]:not([hidden])').getAttribute('aria-label');
    const cleanup = mountPresentation(root);
    await new Promise(resolve => setTimeout(resolve, 1100));
    const state = {
      unchanged: carousel.querySelector('[data-slide]:not([hidden])').getAttribute('aria-label') === initial,
      focused: document.activeElement === control,
      rotation: carousel.querySelector('[data-carousel-rotation]').textContent,
    };
    cleanup();
    root.remove();
    return state;
  });
  assert.deepEqual(state, { unchanged: true, focused: true, rotation: 'Iniciar reprodução' });
}

async function checkFooterVariants(page, audit) {
  const app = page.locator('section#exemplo-aplicacao, section[aria-labelledby="exemplo-aplicacao"]');
  await expect(app.locator('footer strong')).toHaveText('Nexus UI');
  await expect(app.locator('footer span')).toHaveText('Versão 0.1.0');

  await checkFooter(page);
  const retry = page.getByRole('button', { name: 'Tentar novamente' });
  await retry.press('Enter');
  await expect(retry).toHaveAttribute('aria-disabled', 'true');
  await expect(page.getByText('Sincronização concluída.', { exact: true })).toBeVisible();
  await expect(page.getByText('Fila sincronizada.', { exact: true })).toBeVisible();
  await expect(retry).toBeFocused();

  const team = page.getByLabel('Equipe de triagem');
  await team.fill('Financeiro');
  await team.press('Enter');
  await expect(page.getByText('Preferência salva: Financeiro.', { exact: true })).toBeVisible();
  await team.fill('Operações');
  await page.getByRole('button', { name: 'Cancelar', exact: true }).press('Enter');
  await expect(team).toHaveValue('Financeiro');

  const editor = page.getByRole('region', { name: 'Área de edição do projeto' });
  const sticky = editor.locator('footer');
  const project = page.getByLabel('Nome do projeto');
  await project.fill('Triagem');
  await sticky.getByRole('button', { name: 'Descartar', exact: true }).press('Enter');
  await expect(project).toHaveValue('Central de solicitações');
  await project.fill('Projeto atualizado');
  await page.getByLabel('Objetivo', { exact: true }).fill('Objetivo atualizado');
  await sticky.getByRole('button', { name: 'Salvar projeto' }).press('Enter');
  await expect(page.getByText('Projeto salvo: Projeto atualizado.', { exact: true })).toBeVisible();
  await page.getByLabel('Objetivo', { exact: true }).fill('Edição temporária');
  await sticky.getByRole('button', { name: 'Descartar', exact: true }).press('Enter');
  await expect(page.getByLabel('Objetivo', { exact: true })).toHaveValue('Objetivo atualizado');
  await editor.evaluate(element => { element.scrollTop = 0; });
  const footerOffset = element => {
    const footer = element.getBoundingClientRect();
    return element.parentElement.getBoundingClientRect().bottom - footer.bottom;
  };
  assert.ok(Math.abs(await sticky.evaluate(footerOffset)) < 1);
  await expect.poll(() => editor.evaluate(element => { element.scrollTop = element.scrollHeight; return element.scrollTop; })).toBeGreaterThan(0);
  assert.ok(Math.abs(await sticky.evaluate(footerOffset)) < 1);
  await page.getByLabel('Notas da revisão').focus();
  await expect(page.getByLabel('Notas da revisão')).toBeInViewport();

  for (const [label, target] of [['Sobre o programa', '#footer-about'], ['Contato', '#footer-contact']]) {
    await page.getByRole('link', { name: label, exact: true }).press('Enter');
    await expect(page.locator(target)).toBeFocused();
  }
  const email = page.getByLabel('E-mail para novidades');
  await email.fill('invalido');
  await email.press('Enter');
  await expect(page.getByText('Inscrição simulada confirmada.', { exact: true })).toHaveCount(0);
  await email.fill('equipe@example.test');
  await email.press('Enter');
  await expect(page.getByText('Inscrição simulada confirmada.', { exact: true })).toBeVisible();
  await expect(email).toHaveValue('');
  await audit(page);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
}

async function checkProgress(page) {
  for (const [id, values] of [
    ['cores', [['Primário', 58], ['Sucesso', 100], ['Informação', 45], ['Aviso', 72], ['Perigo', 90]]],
    ['alturas', [['Fino', 30], ['Padrão', 48], ['Edição', 64], ['Envio', 82]]],
    ['listras', [['Validação', 55], ['Revisão', 100], ['Exportação', 0]]],
    ['composicao', [['Pago', 40], ['Enviado', 30], ['Visualizado', 20], ['Vencido', 10]]],
    ['tarefa', [['Revisão de acessos', 58]]],
    ['uso', [['Capacidade utilizada', 82]]],
    ['meta', [['37 de 50 revisões mensais', 74]]],
    ['aneis', [['Receita', 68], ['Projetos', 50], ['Horas', 81]]],
    ['lista', [['Inventário', 100], ['Conferência', 76], ['Auditoria', 41], ['Entrega', 0]]],
  ]) {
    const example = page.locator('section#exemplo-' + id + ', section[aria-labelledby="exemplo-' + id + '"]');
    await expect(example.getByRole('progressbar')).toHaveCount(values.length);
    for (const [label, value] of values) {
      const bar = example.getByRole('progressbar', { name: label, exact: true });
      await expect(bar).toHaveAttribute('aria-valuenow', String(value));
      await expect(bar).toHaveAttribute('aria-valuemin', '0');
      await expect(bar).toHaveAttribute('aria-valuemax', '100');
      await expect(bar).toHaveCSS('--nexus-progress-value', value + '%');
    }
  }
  const barHeights = await page.locator('.nexus-progress-track[data-size="thin"], .nexus-progress-track[data-size="tall"]')
    .evaluateAll(bars => bars.map(bar => bar.getBoundingClientRect().height));
  assert.equal(barHeights.length, 3);
  assert.ok(barHeights[0] < barHeights[1] && barHeights[1] === barHeights[2]);
  await expect(page.getByRole('progressbar', { name: 'Revisão', exact: true }).locator('.progress-bar-striped')).toBeVisible();
  const action = page.getByRole('button', { name: 'Exportar relatório' });
  const exportBar = page.getByRole('progressbar', { name: 'Exportação' });
  await action.press('Enter');
  await expect(action).toHaveAttribute('aria-disabled', 'true');
  await expect(action).toBeFocused();
  await expect(page.getByText('Exportação em andamento.', { exact: true })).toBeVisible();
  await expect.poll(async () => Number(await exportBar.getAttribute('aria-valuenow'))).toBeGreaterThan(0);
  await expect(page.getByText('Exportação concluída.', { exact: true })).toBeVisible();
  await expect(exportBar).toHaveAttribute('aria-valuenow', '100');
  await expect(exportBar).toHaveCSS('--nexus-progress-value', '100%');
  await expect(action).not.toHaveAttribute('aria-disabled');
  await page.getByRole('button', { name: 'Limpar temporários' }).press('Enter');
  await expect(page.getByRole('progressbar', { name: 'Capacidade utilizada' })).toHaveAttribute('aria-valuenow', '64');
  await expect(page.getByText('Arquivos temporários removidos. Uso reduzido para 64%.', { exact: true })).toBeVisible();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
}

async function checkLoading(page, audit) {
  const section = id => page.locator('section#exemplo-' + id + ', section[aria-labelledby="exemplo-' + id + '"]');
  const colours = ['Padrão', 'Primário', 'Sucesso', 'Informação', 'Aviso', 'Perigo', 'Texto secundário'];
  for (const [id, type] of [['borda', 'spinner-border'], ['crescer', 'spinner-grow']]) {
    await expect(section(id).locator('.nexus-spinner-sample')).toHaveText(colours);
    await expect(section(id).locator('.' + type + '[aria-hidden="true"]')).toHaveCount(7);
    const sizes = await section('tamanhos').locator('.' + type).evaluateAll(spinners =>
      spinners.map(spinner => parseFloat(getComputedStyle(spinner).width)));
    assert.equal(sizes.length, 3);
    assert.ok(sizes[0] < sizes[1] && sizes[1] < sizes[2]);
  }
  await expect(section('alinhamento').locator('.nexus-loading-preview')).toHaveText(['Sincronizando fila', 'Preparando relatório']);
  for (const [label, message] of [
    ['Salvar alterações', 'Alterações salvas.'],
    ['Enviar arquivo', 'Envio simulado concluído.'],
    ['Processar fila', 'Processamento concluído.'],
  ]) {
    const trigger = page.getByRole('button', { name: label, exact: true });
    const task = page.locator('[data-nexus-loading]').filter({ has: trigger });
    const width = (await trigger.boundingBox()).width;
    await trigger.press('Enter');
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute('aria-disabled', 'true');
    await expect(task.locator('[data-loading-region]')).toHaveAttribute('aria-busy', 'true');
    await expect(task.getByRole('status')).toHaveText('Operação em andamento.');
    await expect(task.locator('[data-loading-indicator]')).toBeVisible();
    assert.ok(Math.abs((await trigger.boundingBox()).width - width) < 1);
    await trigger.press('Enter');
    await page.clock.fastForward(1000);
    await expect(task.getByRole('status')).toHaveText(message);
    await expect(task.locator('[data-loading-indicator]')).toBeHidden();
    await expect(trigger).not.toHaveAttribute('aria-disabled');
  }

  const input = page.getByRole('textbox', { name: 'Protocolo', exact: true });
  await input.fill('   ');
  await input.press('Enter');
  await expect(section('campo').getByRole('status')).toHaveText('Informe um protocolo para consultar.');
  await expect(input).toBeFocused();
  await input.fill('NX-248');
  await input.press('Enter');
  await expect(input).toHaveJSProperty('readOnly', true);
  await expect(section('campo').locator('[data-loading-indicator]')).toBeVisible();
  await page.clock.fastForward(1000);
  await expect(input).toHaveJSProperty('readOnly', false);
  await expect(input).toBeFocused();

  await page.getByRole('button', { name: 'Atualizar painel' }).press('Enter');
  await expect(page.getByText('12 protocolos em triagem.', { exact: true })).toBeVisible();
  await page.clock.fastForward(1000);
  await expect(page.getByText('14 protocolos em triagem.', { exact: true })).toBeVisible();

  const rows = ['NX-248', 'NX-251', 'NX-253'];
  for (const id of rows) {
    await page.getByRole('button', { name: 'Sincronizar ' + id }).press('Enter');
    await expect(page.getByRole('row', { name: new RegExp(id) }).getByRole('status')).toHaveText('Operação em andamento.');
  }
  await page.clock.fastForward(1000);
  for (const id of rows) await expect(page.getByText(id + ' sincronizado.', { exact: true })).toBeVisible();

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(section('crescer').locator('.spinner-grow').first()).toHaveCSS('animation-name', 'none');
  await expect(section('borda').locator('.spinner-border').first()).toHaveCSS('animation-name', 'none');
  await audit(page);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
}

async function checkInterruptedAction(page, moduleName, mountName, selector) {
  const { partial, ...state } = await page.locator(selector).first().evaluate(async (sample, { moduleName, mountName }) => {
    const modules = await import('/modules/' + moduleName + '.js');
    const root = document.createElement('div');
    root.append(sample.cloneNode(true));
    const stop = modules[mountName](root);
    const trigger = root.querySelector('button');
    const status = root.querySelector('[role="status"]');
    const bar = root.querySelector('[role="progressbar"]');
    trigger.click();
    const pending = status.textContent;
    if (bar) await new Promise(resolve => setTimeout(resolve, 300));
    const partial = bar ? Number(bar.getAttribute('aria-valuenow')) : null;
    stop();
    await new Promise(resolve => setTimeout(resolve, 1300));
    return {
      pending, partial, status: status.textContent,
      value: bar?.getAttribute('aria-valuenow') ?? null,
      disabled: trigger.getAttribute('aria-disabled'),
      active: root.querySelector('[aria-busy], [data-progress-active]') !== null,
    };
  }, { moduleName, mountName });
  if (moduleName === 'presentation') assert.ok(partial > 0 && partial < 100);
  assert.deepEqual(state, {
    pending: moduleName === 'loading' ? 'Operação em andamento.' : 'Exportação em andamento.',
    status: '',
    value: moduleName === 'loading' ? null : '0',
    disabled: null, active: false,
  });
}

async function checkButtons(page) {
  const section = id => page.locator('section#exemplo-' + id + ', section[aria-labelledby="exemplo-' + id + '"]');
  for (const [id, labels] of [
    ['solidos', ['Contraste', 'Primária', 'Secundária', 'Sucesso', 'Informação', 'Aviso', 'Perigo', 'Sutil', 'Link']],
    ['contorno', ['Primária', 'Secundária', 'Sucesso', 'Informação', 'Aviso', 'Perigo']],
    ['com-rotulo', ['Novo registro', 'Filtrar', 'Exportar', 'Continuar']],
    ['so-icone', ['Adicionar item', 'Editar item', 'Compartilhar item', 'Remover item', 'Mais opções']],
    ['largura', ['Confirmar solicitação', 'Voltar ao resumo']],
  ]) {
    const status = section(id).locator('[data-control-actions]').getByRole('status');
    for (const label of labels) {
      const button = section(id).getByRole('button', { name: label, exact: true });
      await button.press('Enter');
      await expect(button).toBeFocused();
      await expect(status).not.toBeEmpty();
    }
  }
  for (const style of ['Contraste', 'Discreto']) {
    const sizes = [];
    for (const label of ['Pequeno', 'Padrão', 'Grande']) {
      const size = section('tamanhos').getByRole('button', { name: style + ' · ' + label, exact: true });
      sizes.push((await size.boundingBox()).height);
      await size.press('Enter');
      await expect(section('tamanhos').locator('[data-control-actions]').getByRole('status')).toHaveText('Tamanho ' + label.toLowerCase() + ' selecionado.');
    }
    assert.ok(sizes[0] < sizes[1] && sizes[1] < sizes[2]);
  }
  const initial = page.getByRole('button', { name: 'Seleção inicial', exact: true });
  await expect(initial).toHaveAttribute('aria-pressed', 'true');
  await initial.press('Space');
  await expect(initial).toHaveAttribute('aria-pressed', 'false');
  for (const label of ['Ação bloqueada', 'Ação discreta bloqueada']) {
    await expect(page.getByRole('button', { name: label, exact: true })).toBeDisabled();
  }
  const alignment = page.getByRole('group', { name: 'Alinhamento', exact: true });
  await expect(alignment.getByRole('radio', { name: 'Início' })).toBeChecked();
  for (const [name, value] of [['Centro', 'center'], ['Fim', 'end']]) {
    await alignment.getByText(name, { exact: true }).click();
    await expect(alignment.getByRole('radio', { name })).toBeChecked();
    await expect(section('alinhamento').locator('[data-control-preview]')).toHaveCSS('text-align', value);
  }
  const toggle = page.getByRole('button', { name: 'Fixar registro' });
  await toggle.press('Enter');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(toggle).toBeFocused();
  const save = page.getByRole('button', { name: 'Salvar registro' });
  const originalWidth = (await save.boundingBox()).width;
  await save.press('Enter');
  await expect(save).toHaveAttribute('aria-disabled', 'true');
  assert.equal((await save.boundingBox()).width, originalWidth);
  await expect(page.getByText('Registro salvo.', { exact: true })).toBeVisible();
  await expect(save).toBeFocused();
  const options = page.getByRole('group', { name: 'Período' });
  await options.getByRole('radio', { name: 'Semana' }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(options.getByRole('radio', { name: 'Mês' })).toBeChecked();
  await page.keyboard.press('ArrowDown');
  await expect(options.getByRole('radio', { name: 'Ano' })).toBeChecked();
  await section('dividido').getByRole('button', { name: 'Enviar relatório', exact: true }).press('Enter');
  await expect(section('dividido').locator('[data-nexus-menu]').getByRole('status')).toHaveText('Relatório enviado para a fila local.');
  await section('menu').getByRole('button', { name: 'Ações secundárias', exact: true }).press('Enter');
  await page.getByRole('menuitem', { name: 'Duplicar relatório', exact: true }).press('Enter');
  await expect(section('menu').locator('[data-nexus-menu]').getByRole('status')).toHaveText('Relatório duplicado.');
  const menu = page.getByRole('button', { name: 'Opções de envio' });
  await menu.press('ArrowDown');
  await expect(page.getByRole('menuitem', { name: 'Salvar rascunho' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await page.getByRole('button', { name: 'Negrito' }).press('Enter');
  await expect(page.locator('#control-editor')).toHaveCSS('font-weight', '750');
  await page.getByRole('button', { name: 'Itálico', exact: true }).press('Enter');
  await expect(page.locator('#control-editor')).toHaveCSS('font-style', 'italic');
  await page.getByRole('button', { name: 'Sublinhado', exact: true }).press('Enter');
  await expect(page.locator('#control-editor')).toHaveCSS('text-decoration-line', 'underline');
  await page.getByRole('button', { name: 'Inserir link', exact: true }).press('Enter');
  await expect(page.locator('#control-editor-link')).toBeVisible();
  await page.getByRole('button', { name: 'Inserir mídia' }).press('Enter');
  await expect(page.locator('#control-editor-media')).toBeVisible();
  assert.ok(await page.locator('#control-editor-media img').evaluate(image => image.complete && image.naturalWidth > 0));
  const team = page.getByLabel('Nome da equipe', { exact: true });
  await team.fill('Operações');
  await team.press('Enter');
  await expect(page.getByText('Preferência salva.', { exact: true })).toBeVisible();
  await team.fill('Edição temporária');
  await page.getByRole('button', { name: 'Cancelar edição' }).press('Enter');
  await expect(team).toHaveValue('Operações');
  await team.fill('Outra edição');
  await page.getByRole('button', { name: 'Redefinir', exact: true }).press('Enter');
  await expect(team).toHaveValue('Operações');
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
}

async function checkHints(page, audit) {
  await page.mouse.move(0, 0);
  const trigger = page.getByRole('button', { name: 'Dica · Topo' });
  const tip = page.locator('#tip-top');
  await expect(trigger).toHaveAccessibleDescription('Dica posicionada. Use Escape para dispensar.');
  await trigger.focus();
  await expect(tip).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(tip).toBeHidden();
  await expect(trigger).toBeFocused();
  await page.getByRole('button', { name: 'Dica · Direita' }).hover();
  const right = page.locator('#tip-right');
  await expect(right).toBeVisible();
  await right.hover();
  await expect(right).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(right).toBeHidden();
  const disabled = page.getByRole('group', { name: 'Motivo da indisponibilidade' });
  await disabled.focus();
  await expect(page.locator('#tip-disabled')).toBeVisible();
  await page.keyboard.press('Escape');
  const button = page.getByRole('button', { name: 'Abrir observação' });
  await button.press('Enter');
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('group', { name: 'Observação da fila' })).toBeVisible();
  if (audit) await audit(page);
  await page.keyboard.press('Escape');
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await expect(button).toBeFocused();
  const hover = page.getByRole('button', { name: 'Consultar atualização' });
  await hover.hover();
  await expect(page.getByRole('group', { name: 'Atualização' })).toBeVisible();
  await hover.click();
  await expect(hover).toBeFocused();
  await expect(page.getByRole('group', { name: 'Atualização' })).toBeVisible();
  await page.mouse.move(0, 0);
  await expect(page.getByRole('group', { name: 'Atualização' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('group', { name: 'Atualização' })).toBeHidden();
  const measurement = page.getByRole('button', { name: '4 pendentes' });
  await measurement.press('Enter');
  const balloon = page.locator('#balloon-table-alert');
  await expect(balloon).toBeVisible();
  const box = await balloon.boundingBox();
  assert.ok(box.x >= 0 && box.x + box.width <= page.viewportSize().width);
  await page.keyboard.press('Escape');
  await expect(balloon).toBeHidden();

  for (const id of [
    'tip-bottom', 'tip-left', 'tip-link', 'tip-format-bold', 'tip-format-italic', 'tip-format-underline',
    'tip-toolbar-link', 'tip-toolbar-comment', 'tip-person-0', 'tip-person-1', 'tip-person-2', 'tip-person-3',
    'tip-person-4', 'tip-file-0', 'tip-file-1', 'tip-label', 'tip-table-alert', 'tip-table-info',
  ]) {
    const origin = page.locator('[aria-describedby="' + id + '"][data-context-trigger]');
    // A página pode ainda estar rolando após o último balão. O componente
    // dispensa dicas fora da tela ao receber scrollend.
    await origin.scrollIntoViewIfNeeded();
    await expect(origin).toBeInViewport();
    await origin.focus();
    await expect(origin).toBeFocused();
    await expect(page.locator('#' + id)).toBeVisible();
    await expect(origin).toHaveAccessibleDescription(await page.locator('#' + id).innerText());
    await page.keyboard.press('Escape');
    await expect(page.locator('#' + id)).toBeHidden();
  }

  for (const id of ['balloon-top', 'balloon-right', 'balloon-bottom', 'balloon-left', 'balloon-body', 'balloon-table-info']) {
    const origin = page.locator('[aria-controls="' + id + '"][data-context-trigger]');
    await origin.press('Enter');
    const layer = page.locator('#' + id);
    await expect(layer).toBeVisible();
    const rect = await layer.boundingBox();
    const { width, height } = page.viewportSize();
    assert.ok(rect.x >= 0 && rect.x + rect.width <= width && rect.y >= 0 && rect.y + rect.height <= height, id);
    await origin.press('Enter');
    await expect(layer).toBeHidden();
    await expect(origin).toHaveAttribute('aria-expanded', 'false');
  }
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));

}

async function checkTypography(page) {
  const section = id => page.locator('section#exemplo-' + id + ', section[aria-labelledby="exemplo-' + id + '"]');
  for (const [id, selector, count] of [
    ['niveis', '[data-level]', 6], ['destaque', '.nexus-type > p', 4],
    ['inline', 'mark, del, s, ins, u, small, strong, em, abbr', 9],
    ['citacoes', 'figure:has(blockquote):has(figcaption)', 2], ['listas', '.nexus-type-list-grid :is(ul, ol)', 4],
    ['termos', 'dl > dt + dd', 5], ['cores', '[data-type-color]', 6], ['pesos', '.nexus-type > p[style]', 5],
    ['tamanhos', '.nexus-type > p', 4], ['caso', '.nexus-type > p', 3], ['utilitarios', '.nexus-type > p', 4],
    ['composicao', 'article > *', 7],
  ]) await expect(section(id).locator(selector)).toHaveCount(count);
  const levels = await section('niveis').locator('[data-level]').evaluateAll(items =>
    items.map(item => parseFloat(getComputedStyle(item).fontSize)));
  assert.ok(levels.every((level, index) => index === 0 || levels[index - 1] > level));
  const weights = await section('pesos').locator('.nexus-type > p').evaluateAll(items =>
    items.map(item => Number(getComputedStyle(item).fontWeight)));
  assert.deepEqual(weights, [300, 400, 500, 600, 700]);
  const transformations = await section('caso').locator('.nexus-type > p').evaluateAll(items =>
    items.map(item => getComputedStyle(item).textTransform));
  assert.deepEqual(transformations, ['uppercase', 'lowercase', 'capitalize']);
  await expect(section('utilitarios').locator('.nexus-type-tabular')).toHaveCSS('font-variant-numeric', 'tabular-nums');
  const truncated = section('utilitarios').locator('.nexus-type-truncate');
  await expect(truncated).toHaveCSS('text-overflow', 'ellipsis');
  await truncated.focus();
  await expect(truncated).toHaveCSS('white-space', 'normal');
  await expect(section('codigo').locator('p > code')).toHaveText('statusCadastro');
  await expect(section('codigo').locator('kbd')).toHaveText(['Tab', 'Shift', 'Tab']);
  const sample = page.getByRole('region', { name: 'Exemplo de registro em JSON' });
  await sample.focus();
  await expect(sample).toBeFocused();
  await expect(sample).toHaveAttribute('dir', 'ltr');
  await expect(sample).toContainText('NX-248');
  if (page.viewportSize().width <= 320) {
    await sample.press('ArrowRight');
    await expect.poll(() => sample.evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
  }
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
  await expect(page.getByRole('heading', { name: 'Preparação da revisão mensal' })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  assert.ok(await page.evaluate(() => [...document.fonts].some(face =>
    face.family.includes('Urbanist') && face.status === 'loaded')));
}

async function checkAvatars(page, offline = false) {
  const example = id => page.locator('section#exemplo-' + id + ', section[aria-labelledby="exemplo-' + id + '"]');
  for (const id of ['imagem', 'iniciais']) {
    const avatars = example(id).getByRole('img');
    await expect(avatars).toHaveCount(5);
    for (const [index, name] of ['Ana Lima', 'Bruno Vieira', 'Camila Moura', 'Diego Santos', 'Elisa Rocha'].entries()) {
      await expect(avatars.nth(index)).toHaveAccessibleName(name);
    }
    const widths = await avatars.evaluateAll(items => items.map(item => item.getBoundingClientRect().width));
    assert.ok(widths.every((width, index) => index === 0 || widths[index - 1] < width));
  }
  for (const [id, shape] of [['circular', 'circle'], ['quadrado', 'rounded']]) {
    const avatars = example(id).locator('[data-shape="' + shape + '"]');
    await expect(avatars).toHaveCount(5);
    await expect(avatars.locator('xpath=self::*[@data-portrait]')).toHaveCount(1);
    for (const tone of ['cyan', 'mist', 'gray']) await expect(example(id).locator('[data-tone="' + tone + '"]')).toBeVisible();
  }
  await expect(example('status').locator('[data-presence] small')).toHaveText(
    ['Disponível', 'Em pausa', 'Em reunião', 'Ausente', 'Disponível']);
  await expect(page.getByRole('list', { name: 'Grupo com iniciais' }).locator('[data-shape="rounded"]')).toHaveCount(3);
  await expect(page.getByRole('list', { name: 'Grupo padrão' }).getByRole('listitem')).toHaveCount(4);
  await expect(example('comentarios').locator('article [data-size]')).toHaveCount(2);
  await expect(example('comentarios').locator('article [data-size="sm"]')).toHaveCount(1);
  await expect(example('equipe').locator('article [data-size="lg"]')).toHaveCount(6);
  await expect(page.getByRole('list', { name: 'Grupo pequeno' }).getByRole('img')).toHaveCount(3);
  const button = page.getByRole('button', { name: '+3 integrantes' });
  await expect(button).toHaveAccessibleDescription('Diego Santos, Elisa Rocha e Fabiana Reis.');
  await button.focus();
  await expect(page.getByRole('tooltip')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('tooltip')).toBeHidden();
  await expect(button).toBeFocused();
  const table = page.getByRole('table', { name: 'Equipe de operação' });
  await expect(table.getByRole('row')).toHaveCount(6);
  const picture = page.locator('[data-portrait]').first();
  assert.ok(await picture.evaluate(async (element, localFile) => {
    const source = getComputedStyle(element, '::after').backgroundImage.match(/^url\("(.*)"\)$/)?.[1];
    if (!source || (localFile && !source.startsWith('data:image/webp;base64,'))) return false;
    const image = new Image();
    image.src = source;
    await image.decode();
    return image.naturalWidth === 576 && image.naturalHeight === 384;
  }, offline));
}

async function checkBlocking(page, audit) {
  const start = page.getByRole('button', { name: 'Bloquear cartão' });
  const card = page.locator('[data-nexus-block]').filter({ has: page.getByText('Pedido de revisão de cadastro.') });
  const content = card.locator('[data-block-content]');
  await start.press('Enter');
  const release = page.getByRole('button', { name: 'Liberar cartão' });
  await expect(release).toBeFocused();
  await expect(content).toHaveAttribute('inert', '');
  await content.locator('a').evaluate(link => link.focus());
  await expect(release).toBeFocused();
  await release.press('Enter');
  await expect(start).toBeFocused();
  await expect(content.getByRole('link')).toBeVisible();

  for (const label of ['Principal', 'Discreta', 'Ícone']) {
    const lock = page.getByRole('button', { name: 'Bloquear · ' + label, exact: true });
    const mini = page.locator('[data-nexus-block]').filter({
      has: page.locator('[data-block-start]').filter({ hasText: 'Bloquear · ' + label }),
    });
    await lock.press('Enter');
    await expect(mini.locator('[data-block-content]')).toHaveAttribute('inert', '');
    const unlock = page.getByRole('button', { name: 'Liberar · ' + label, exact: true });
    await expect(unlock).toBeFocused();
    await unlock.press('Enter');
    await expect(mini.locator('[data-block-content]')).not.toHaveAttribute('inert');
    await expect(lock).toBeFocused();
  }

  const table = page.getByRole('table', { name: 'Permissões por protocolo' });
  const rows = table.locator('tbody tr [data-block-content]');
  for (const [index, id] of ['NX-301', 'NX-302', 'NX-303'].entries()) {
    await table.getByRole('button', { name: 'Bloquear ' + id }).press('Enter');
    await expect(rows.nth(index)).toHaveAttribute('inert', '');
    await expect(rows.and(table.locator('[inert]'))).toHaveCount(1);
    await table.getByRole('button', { name: 'Liberar ' + id }).press('Enter');
    await expect(rows.nth(index)).not.toHaveAttribute('inert');
  }

  const job = page.getByRole('button', { name: 'Iniciar importação' });
  const cancel = page.getByRole('button', { name: 'Cancelar importação' });
  await job.press('Enter');
  await expect(cancel).toBeFocused();
  await expect(page.locator('[data-nexus-block="progress"] [data-block-content]')).toHaveAttribute('aria-busy', 'true');
  await cancel.press('Enter');
  await expect(page.getByText('Processamento cancelado.', { exact: true })).toBeVisible();
  await job.press('Enter');
  await expect(page.getByRole('progressbar', { name: 'Progresso da importação' })).toHaveAttribute('value', '100');
  await expect(job).toBeFocused();

  const elsewhere = page.getByLabel('Nota de revisão');
  await job.press('Enter');
  await elsewhere.focus();
  await expect(page.getByRole('progressbar', { name: 'Progresso da importação' })).toHaveAttribute('value', '100');
  await expect(job).toBeVisible();
  await expect(elsewhere).toBeFocused();


  await page.getByRole('button', { name: 'Sincronizar fila' }).press('Enter');
  await expect(page.getByText('Falha simulada. Tente novamente ou cancele.', { exact: true })).toBeVisible();
  await expect(page.locator('[data-nexus-block="recovery"] [data-block-content]')).toHaveAttribute('inert', '');
  await page.getByRole('button', { name: 'Tentar novamente' }).press('Enter');
  await expect(page.getByRole('button', { name: 'Sincronizar fila' })).toBeFocused();

  const note = page.getByLabel('Nota de revisão');
  await page.getByRole('button', { name: 'Bloquear edição' }).press('Enter');
  await expect(note).toHaveAttribute('readonly', '');
  await expect(note).toBeEnabled();
  await page.getByRole('button', { name: 'Liberar edição' }).press('Enter');
  await expect(note).toBeEditable();

  const pageBlock = page.getByRole('button', { name: 'Aplicar bloqueio de página' });
  await pageBlock.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Página bloqueada' });
  await expect(dialog.getByRole('button', { name: 'Liberar página' })).toBeFocused();
  if (audit) await audit(page);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(pageBlock).toBeFocused();
}

async function checkMovement(page, nativeDrag = false) {
  const queue = page.getByRole('list', { name: 'Fila de revisão' });
  const first = queue.getByRole('button', { name: 'Mover Conferir cadastro' });
  const last = queue.getByRole('button', { name: 'Mover Enviar parecer' });
  await last.press('Enter');
  await expect(last).toHaveAttribute('aria-pressed', 'true');
  await first.press('Enter');
  await expect(queue.getByRole('listitem').first()).toContainText('Enviar parecer');
  await expect(last).toBeFocused();
  await page.getByRole('button', { name: 'Restaurar ordem' }).press('Enter');
  await expect(queue.getByRole('listitem').first()).toContainText('Conferir cadastro');
  const work = page.getByRole('button', { name: 'Mover Revisar cadastro' });
  const target = page.getByRole('button', { name: 'Soltar em Concluído' });
  if (nativeDrag) await work.dragTo(target);
  else {
    await work.press('Enter');
    await target.press('Enter');
  }
  await expect(page.getByRole('list', { name: 'Concluído' })).toContainText('Revisar cadastro');
  await expect(work).toBeFocused();

  const grid = page.getByRole('list', { name: 'Painéis', exact: true });
  const tile = grid.getByRole('button', { name: 'Mover Auditoria', exact: true });
  const destination = grid.getByRole('button', { name: 'Mover Solicitações', exact: true });
  if (nativeDrag) await tile.dragTo(destination);
  else {
    await tile.press('Space');
    await destination.press('Enter');
  }
  await expect(grid.getByRole('listitem').first()).toHaveText('Auditoria');
  await expect(tile).toBeFocused();

  const file = page.getByRole('button', { name: 'Mover relatorio-de-revisao.pdf' });
  await file.press('Enter');
  await page.keyboard.press('Escape');
  await expect(file).toHaveAttribute('aria-pressed', 'false');
  await expect(file).toBeFocused();
  await file.press('Enter');
  await page.getByRole('button', { name: 'Soltar em Arquivo' }).press('Enter');
  await expect(page.getByRole('list', { name: 'Arquivo', exact: true })).toContainText('relatorio-de-revisao.pdf');

  const alternatives = page.getByRole('list', { name: 'Documentos da revisão' });
  const move = alternatives.getByRole('button', { name: 'Mover Relatório para cima' });
  await move.press('Enter');
  await expect(alternatives.getByRole('listitem').first()).toContainText('Relatório');
  await expect(move).toBeFocused();
  await expect(move).toHaveAttribute('aria-disabled', 'true');
  await move.press('Enter');
  await expect(alternatives.getByRole('listitem').first()).toContainText('Relatório');
  const down = alternatives.getByRole('button', { name: 'Mover Relatório para baixo' });
  await down.press('Space');
  await expect(alternatives.getByRole('listitem').nth(1)).toContainText('Relatório');
  await expect(down).toBeFocused();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));

}

async function checkPrototypeRail(page) {
  const workspace = page.locator('.workspace');
  const navigation = page.locator('#catalog-nav');
  await expect(navigation.locator('.rail-section-name')).toHaveText(rules['prototype-rail'].expected.sections);
  const canonicalRoutes = navigationManifest.entries.filter(entry => entry.type === 'page').map(entry => entry.route).sort();
  const menuRoutes = await navigation.locator('a').evaluateAll(links => links.map(link => link.getAttribute('href')).sort());
  assert.deepEqual(menuRoutes, canonicalRoutes);
  await expect(navigation.locator('summary').filter({ hasText: 'Catálogo completo' })).toHaveCount(0);
  await expect(navigation.locator('.rail-branch summary:not(:has(> .rail-icon))')).toHaveCount(0);
  const models = navigation.locator('summary').filter({ hasText: 'Comércio eletrônico' });
  await models.press('Enter');
  await expect(models.locator('..')).toHaveAttribute('open', '');
  await expect(navigation.locator('summary').filter({ hasText: 'Autenticação' })).toBeVisible();
  await models.press('Enter');

  await expect(navigation.locator('.rail-branch summary').filter({ hasText: 'Tabelas de dados' })).toBeVisible();
  const collapse = page.getByRole('button', { name: 'Recolher menu' });
  const rail = page.locator('.sidebar');
  assert.equal(Math.round((await rail.boundingBox()).width), rules['prototype-rail'].expected.width);
  await collapse.press('Enter');
  await expect(workspace).toHaveAttribute('data-rail-collapsed', '');
  await expect(navigation.locator('.menu-label').first()).toBeHidden();
  await page.getByRole('button', { name: 'Expandir menu' }).press('Enter');
  await expect(navigation).toBeVisible();
}

async function checkPrototypeButtons(page) {
  const solid = page.locator('#exemplo-solidos');
  await expect(solid).toHaveCSS('border-top-left-radius', rules['prototype-cards'].expected.radius);
  await expect(solid.getByRole('button', { name: 'Contraste', exact: true })).toHaveCSS('border-top-left-radius', rules['prototype-cards'].expected.pillRadius);
  const contour = await page.locator('#exemplo-contorno').boundingBox();
  const sizes = await page.locator('#exemplo-tamanhos').boundingBox();
  assert.ok(Math.abs(contour.y - sizes.y) < 1 && contour.x !== sizes.x);
  await expect(page.locator('[data-layout="catalog-grid"] .demo-group')).toHaveCount(3);
}

async function checkPrototypeDashboard(page) {
  await expect(page.getByRole('heading', { name: 'Biblioteca de interface' })).toBeVisible();
  await expect(page.getByRole('progressbar', { name: 'Orçamento utilizado' })).toHaveAttribute('aria-valuenow', '64');
  await expect(page.getByRole('heading', { name: 'Resumo operacional' })).toBeVisible();
  const library = await page.locator('.dashboard-library').boundingBox();
  const projects = await page.locator('.dashboard-projects').boundingBox();
  assert.ok(Math.abs(library.y - projects.y) < 1 && library.width > projects.width);
}

async function checkTableExamples(page, family) {
  if (family === basicTables) {
    await expect(page.getByRole('table', { name: 'Tabela compacta com total' }).locator('tfoot')).toContainText('2.550,00');
    const open = page.getByText('Detalhes de Portal Aurora', { exact: true });
    await open.press('Enter');
    await expect(page.getByText('Revisão da página inicial', { exact: true })).toBeVisible();
    const overflow = page.getByRole('region', { name: 'Área rolável: Tabela com vários meses' });
    assert.ok(await overflow.evaluate(region => region.scrollWidth >= region.clientWidth));
    return;
  }
  const scope = page.locator('[data-nexus-interactive-table]').first();
  const search = scope.getByRole('searchbox');
  const pages = scope.getByRole('navigation');
  const count = scope.getByRole('status');
  await expect(count).toHaveText('1–5 de 12 registros');
  await expect(pages.getByRole('button', { name: 'Página 1', exact: true })).toHaveAttribute('aria-current', 'page');
  await pages.getByRole('button', { name: 'Página 2', exact: true }).press('Enter');
  await expect(pages.getByRole('button', { name: 'Página 2', exact: true })).toBeFocused();
  await expect(count).toHaveText('6–10 de 12 registros');
  await pages.getByRole('button', { name: 'Próxima' }).press('Enter');
  await expect(count).toHaveText('11–12 de 12 registros');
  await expect(pages.getByRole('button', { name: 'Próxima' })).toHaveAttribute('aria-disabled', 'true');
  await scope.getByLabel('Registros por página').selectOption('10');
  await expect(count).toHaveText('1–10 de 12 registros');
  if (family === clientTables) {
    const files = page.getByRole('table', { name: 'Arquivos de projeto' });
    const sort = files.getByRole('button', { name: 'Tamanho' });
    await sort.press('Enter');
    await expect(files.getByRole('rowheader').first()).toHaveText('Cronograma');
    await expect(files.getByRole('columnheader', { name: 'Tamanho' })).toHaveAttribute('aria-sort', 'ascending');
    await sort.press('Enter');
    await expect(files.getByRole('rowheader').first()).toHaveText('Relatório');
    await search.fill('estudio mare');
    await expect(scope.getByRole('rowheader')).toHaveText('Estúdio Maré');
    await search.fill('sem resultados');
  } else {
    await scope.getByLabel('Estado da fatura').selectOption('Vencido');
    await expect(count).toHaveText('1–3 de 3 registros');
    await scope.getByLabel('Responsável').selectOption('Bia Torres');
    await expect(scope.getByRole('rowheader')).toHaveText('FT-203');
    await scope.getByLabel('Faixa de valor').selectOption('2000:5000');
    await expect(scope.getByRole('rowheader')).toHaveText('FT-203');
    await search.fill('alameda');
  }
  await expect(count).toHaveText('0 registros');
  await expect(scope.getByText('Nenhum registro corresponde aos filtros.')).toBeVisible();
  if (family === filteredTables) {
    await scope.getByRole('button', { name: 'Limpar filtros' }).press('Enter');
    await expect(count).toHaveText('1–10 de 12 registros');
  }
}

async function checkAdvancedTable(page, family) {
  const scope = page.locator('[data-nexus-interactive-table]');
  if (family === groupedTables) {
    const group = scope.getByRole('button', { name: 'Portal Aurora (2)', exact: true });
    await group.press('Enter');
    await expect(group).toHaveAttribute('aria-expanded', 'false');
    await expect(group).toBeFocused();
    await expect(scope.getByText('Revisar tipografia', { exact: true })).toHaveCount(0);
    await scope.getByRole('button', { name: 'Recolher todos' }).click();
    await expect(scope.getByRole('rowheader')).toHaveCount(0);
    await scope.getByRole('button', { name: 'Expandir todos' }).click();
    await expect(scope.getByRole('rowheader')).toHaveCount(6);
    await scope.getByLabel('Agrupar por').selectOption('2');
    await expect(scope.getByRole('button', { name: 'João Alves (2)', exact: true })).toBeVisible();
    await scope.getByLabel('Agrupar por').selectOption('3');
    await expect(scope.getByRole('button', { name: 'Concluído (2)', exact: true })).toBeVisible();
    await scope.getByRole('searchbox').fill('integracao');
    await expect(scope.getByRole('rowheader')).toHaveText('Conferir integração');
    await scope.getByRole('button', { name: 'Tarefa', exact: true }).click();
    await expect(scope.getByRole('columnheader', { name: 'Tarefa', exact: true })).toHaveAttribute('aria-sort', 'ascending');
    return;
  }
  if (family === editableTables) {
    const row = scope.getByRole('row', { name: /Editar serviço de Pesquisa/ });
    await row.getByRole('button', { name: /Editar quantidade/ }).press('Enter');
    const quantity = scope.getByRole('spinbutton', { name: 'Quantidade do serviço' });
    await expect(quantity).toBeFocused();
    await quantity.fill('5');
    await quantity.press('Escape');
    await expect(row.getByRole('button', { name: /^2, Editar quantidade/ })).toBeFocused();
    await row.getByRole('button', { name: /Editar quantidade/ }).click();
    await quantity.fill('5');
    await quantity.press('Enter');
    await expect(row).toContainText('1.250,00');
    await scope.getByRole('button', { name: 'Desfazer', exact: true }).click();
    await expect(row).toContainText('500,00');
    await scope.getByRole('button', { name: 'Adicionar serviço' }).click();
    const name = scope.getByRole('textbox', { name: 'Nome do serviço' });
    await expect(name).toBeFocused();
    await name.fill('Oficina técnica');
    await name.press('Enter');
    await scope.getByRole('searchbox').fill('oficina tecnica');
    await expect(scope.getByRole('rowheader')).toContainText('Oficina técnica');
    await scope.getByRole('button', { name: 'Desfazer', exact: true }).click();
    await scope.getByRole('button', { name: 'Desfazer', exact: true }).click();
    await expect(scope.getByText('0 registros', { exact: true })).toBeVisible();
    return;
  }
  const budget = scope.getByRole('checkbox', { name: 'Orçamento' });
  await budget.uncheck();
  await expect(scope.getByRole('columnheader', { name: 'Orçamento', exact: true })).toBeHidden();
  await scope.getByRole('searchbox').fill('aurora');
  for (const [kind, pattern] of [['CSV', /"Projeto Aurora"/], ['JSON', /"Projeto": "Projeto Aurora"/]]) {
    const [download] = await Promise.all([
      page.waitForEvent('download'), scope.getByRole('button', { name: 'Exportar ' + kind }).click(),
    ]);
    assert.equal(download.suggestedFilename(), 'projetos-nexus.' + kind.toLowerCase());
    const content = await readFile(await download.path(), 'utf8');
    assert.match(content, pattern);
    assert.doesNotMatch(content, /Orçamento|Alameda/);
  }
  await page.evaluate(() => {
    window.print = () => {
      document.documentElement.dataset.printSnapshot = document.querySelector('.nexus-table-print').textContent;
    };
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: {
      writeText: async () => { throw new Error('Clipboard unavailable'); },
    } });
  });
  await scope.getByRole('button', { name: 'Copiar', exact: true }).click();
  await expect(scope.getByRole('textbox', { name: 'Resultados para copiar' })).toHaveValue(/Projeto Aurora/);
  await scope.getByRole('button', { name: 'Imprimir' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-print-snapshot', /Projeto Aurora/);
  await expect(page.locator('html')).not.toHaveAttribute('data-print-snapshot', /Orçamento|Alameda/);
  await budget.check();
  await expect(scope.getByRole('columnheader', { name: 'Orçamento', exact: true })).toBeVisible();
}

async function checkChartExamples(page, family) {
  if (family === lineCharts) {
    await page.getByRole('radio', { name: 'Reta' }).check();
    await expect(page.locator('.nexus-chart-straight')).toBeVisible();
    await expect(page.locator('.nexus-chart-default').first()).toBeHidden();
    await expect(page.getByText('Eventos · Jan — Revisão · Jun — Nova campanha', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Visitas à central de ajuda' })).toBeVisible();
    const cash = page.getByRole('heading', { name: 'Fluxo de caixa', exact: true }).locator('..');
    const disclosure = cash.locator('.nexus-chart-data > summary');
    await expect(disclosure).toHaveAttribute('aria-label', 'Ver dados do gráfico: Fluxo de caixa');
    await disclosure.press('Enter');
    await expect(cash.getByRole('columnheader', { name: 'Saídas' })).toBeVisible();
    await expect(cash.getByRole('cell', { name: '-5', exact: true })).toBeVisible();
    return;
  }
  if (family === barCharts) {
    const mode = page.getByRole('group', { name: 'Exibição' });
    await mode.getByRole('radio', { name: 'Empilhadas' }).press('Space');
    const quarter = page.getByRole('group', { name: 'Período' });
    await quarter.getByRole('radio', { name: '4º trimestre' }).press('Space');
    const selected = page.locator('[data-chart-quarter="3"]');
    await expect(selected.locator('[data-chart-mode="1"] svg')).toBeVisible();
    await expect(selected.locator('[data-chart-mode="0"]')).toBeHidden();
    await expect(page.locator('[data-chart-quarter="0"]')).toBeHidden();
    const disclosure = selected.locator('.nexus-chart-data > summary');
    await expect(disclosure).toHaveAttribute('aria-label', 'Ver dados do gráfico: Colunas por serviço — 4º trimestre');
    await disclosure.press('Enter');
    await expect(selected.getByRole('table', { name: 'Colunas por serviço — 4º trimestre' })).toBeVisible();
    await expect(selected.getByRole('row', { name: 'Web 39 49' })).toBeVisible();
    const variation = page.getByRole('heading', { name: 'Variação mensal', exact: true }).locator('..');
    await variation.getByText('Ver dados do gráfico', { exact: true }).press('Enter');
    await expect(variation.getByRole('row', { name: 'Fev -4' })).toBeVisible();
    return;
  }
  await expect(page.getByText('64%', { exact: true })).toBeVisible();
  const income = page.getByRole('heading', { name: 'Distribuição de receita', exact: true }).locator('..');
  await expect(income.getByText('96 R$ mil', { exact: true })).toBeVisible();
  await income.getByText('Ver dados do gráfico', { exact: true }).press('Enter');
  await expect(income.getByRole('table', { name: 'Receita por serviço' }).getByRole('row', { name: 'Web 96 33,1' })).toBeVisible();
  const hours = page.getByRole('heading', { name: 'Horas por serviço', exact: true }).locator('..');
  await expect(hours.locator('.nexus-sector-legend li')).toHaveCount(6);
}

async function checkAdvancedCharts(page, family) {
  if (family === radarCharts) {
    const toggle = page.getByRole('radio', { name: 'Somente linhas' });
    await toggle.press('Space');
    await expect(toggle).toBeChecked();
    await expect(page.locator('.nexus-radar-content').first().locator('.nexus-radar-area').first()).toHaveCSS('fill-opacity', '0');
    const target = page.getByRole('heading', { name: 'Competências contra meta' }).locator('..');
    await target.getByText('Ver dados do gráfico', { exact: true }).press('Enter');
    await expect(target.getByRole('row', { name: 'Pesquisa 78 85 -7' })).toBeVisible();
    return;
  }
  if (family === mixedCharts) {
    const pareto = page.getByRole('heading', { name: 'Diagrama de Pareto' }).locator('..');
    await pareto.getByText('Ver dados do gráfico', { exact: true }).press('Enter');
    await expect(pareto.getByRole('row', { name: 'Outros 9 100' })).toBeVisible();
    const forecast = page.getByRole('heading', { name: 'Projeção de receita', exact: true }).locator('..');
    await forecast.getByText('Ver dados do gráfico', { exact: true }).press('Enter');
    await expect(forecast.getByRole('row', { name: 'Jun — 83 79' })).toBeVisible();
    await expect(forecast.locator('polyline[stroke-dasharray]')).toHaveCount(1);
    return;
  }
  const revenue = page.getByRole('heading', { name: 'Receita semanal' }).locator('..');
  await expect(revenue.locator('.nexus-spark-metric strong')).toHaveText('51');
  const annual = page.getByRole('heading', { name: 'Comparações anuais em minigráficos' }).locator('..');
  await expect(annual.locator('.nexus-spark-plot polyline')).toHaveCount(6);
  await annual.getByText('Ver dados do gráfico', { exact: true }).press('Enter');
  const data = annual.getByRole('table', { name: 'Comparações anuais por período', exact: true });
  await expect(data.getByRole('row', { name: 'Jun 31 24 14 11 8 7' })).toBeVisible();
}

async function checkMaps(page) {
  const clients = page.getByRole('heading', { name: 'Mapa e lista de clientes fictícios' }).locator('..');
  const markers = clients.getByRole('region', { name: 'Mapa de clientes' });
  const list = clients.getByRole('list', { name: 'Locais do mapa' });
  await expect(markers.getByRole('button')).toHaveCount(25);
  await expect(list.getByRole('button')).toHaveCount(25);
  const filter = clients.getByLabel('Estado dos clientes');
  for (const [value, count] of [['active', 9], ['prospect', 8], ['paused', 8], ['', 25]]) {
    await filter.selectOption(value);
    await expect(markers.getByRole('button')).toHaveCount(count);
    await expect(list.getByRole('button')).toHaveCount(count);
  }
  const farol = markers.getByRole('button', { name: /Selecionar no mapa: Farol Norte$/ });
  await farol.press('Enter');
  await expect(list.getByRole('button', { name: /Farol Norte/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(clients.getByRole('status')).toHaveText('Farol Norte · Vancouver · Ativo');
  await filter.selectOption('paused');
  await expect(clients.getByRole('status')).toContainText('8 locais');
  await expect(farol).toHaveCount(0);
  await filter.selectOption('');
  const maré = list.getByRole('button', { name: /Maré Studio/ });
  await maré.press('Enter');
  await expect(markers.getByRole('button', { name: /Selecionar no mapa: Maré Studio$/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(maré).toBeFocused();

  const offices = page.getByRole('heading', { name: 'Mapa de unidades' }).locator('..');
  await offices.getByRole('list').getByRole('button', { name: /Lisboa/ }).press('Enter');
  await expect(offices.getByRole('button', { name: /Selecionar no mapa: Lisboa$/ })).toHaveAttribute('aria-pressed', 'true');
  const enlarge = offices.getByRole('button', { name: 'Ampliar' });
  for (let index = 0; index < 4; index += 1) await enlarge.press('Enter');
  await expect(offices.locator('[data-map-scale]')).toHaveText('200%');
  await expect(enlarge).toHaveAttribute('aria-disabled', 'true');
  await offices.getByRole('button', { name: 'Reduzir' }).press('Enter');
  await expect(offices.locator('[data-map-scale]')).toHaveText('175%');
  await offices.getByRole('button', { name: 'Restaurar zoom' }).press('Enter');
  await expect(offices.locator('[data-map-scale]')).toHaveText('100%');

  const route = page.getByRole('heading', { name: 'Mapa com trajeto' }).locator('..');
  await expect(route.getByRole('list', { name: 'Etapas do trajeto' }).getByRole('listitem')).toHaveCount(4);
  await route.getByRole('button', { name: /Selecionar no mapa: Alfama$/ }).press('Enter');
  await expect(route.getByRole('status')).toHaveText('Alfama · Dia 3 · Encerramento');
}

async function checkDashboardExamples(page, family) {
  const section = name => page.getByRole('heading', { name, exact: true }).locator('..');
  if (family === overviewDashboard) {
    const calendar = section('Calendário mensal em painel');
    await calendar.getByRole('button', { name: 'Mês seguinte' }).press('Enter');
    await expect(calendar.getByRole('status')).toHaveText('Janeiro de 2027');
    await calendar.getByRole('button', { name: 'Mês anterior' }).press('Enter');
    await expect(calendar.getByRole('status')).toHaveText('Dezembro de 2026');
    const approvals = section('Arquivos sujeitos a aprovação');
    const menu = approvals.getByText('Ações de Briefing.pdf', { exact: true });
    await menu.press('Enter');
    await approvals.getByRole('button', { name: 'Aprovar' }).press('Enter');
    await expect(approvals.getByRole('row', { name: /Briefing.pdf/ })).toContainText('Aprovado');
    await expect(menu).toBeFocused();
    const notes = section('Notas do dia');
    await notes.getByRole('button', { name: 'Próxima nota' }).press('Enter');
    await expect(notes.getByRole('status')).toHaveText('Nota 2 de 3');
    await notes.getByRole('button', { name: 'Dispensar nota' }).press('Enter');
    await expect(notes.getByRole('status')).toHaveText('Nota 3 de 3');
    await notes.getByRole('button', { name: 'Nota anterior' }).press('Enter');
    await expect(notes.getByRole('status')).toHaveText('Nota 1 de 3');
    return;
  }
  if (family === operationsDashboard) {
    const profit = section('Lucro líquido por período');
    await profit.getByLabel('Período de lucro').selectOption({ label: 'Trinta dias' });
    await expect(profit.locator('[data-dashboard-panel="2"]')).toBeVisible();
    const health = section('Clientes com saúde operacional');
    await health.getByLabel('Saúde dos clientes').selectOption({ label: 'Em risco' });
    await expect(health.getByRole('rowheader')).toHaveText('Alameda');
    await health.getByRole('button', { name: 'Marcar ação para Alameda' }).press('Enter');
    await expect(health.getByRole('status')).toHaveText('Ação registrada para Alameda.');
    const workload = section('Carga da equipe com distribuição de tarefas');
    await workload.getByRole('button', { name: 'Atribuir automaticamente' }).press('Enter');
    await expect(workload.getByText('Lia Nunes', { exact: true })).toBeVisible();
    await workload.getByRole('button', { name: 'Restaurar atribuições' }).press('Enter');
    await expect(workload.getByText('Sem responsável', { exact: true })).toHaveCount(3);
    const payments = section('Pagamentos recentes');
    await payments.getByLabel('Intervalo de pagamentos').selectOption({ label: 'Últimas 48 horas' });
    await payments.getByLabel('Situação de pagamentos').selectOption({ label: 'Vencido' });
    await expect(payments.getByRole('rowheader')).toHaveText('PG-602');
    return;
  }
  const map = section('Mapa de clientes por região');
  await map.getByLabel('Indicador do mapa regional').selectOption({ label: 'Receita' });
  const visible = map.locator('[data-dashboard-panel="1"]');
  await visible.getByRole('list', { name: 'Locais do mapa' }).getByRole('button', { name: /Portugal/ }).press('Enter');
  await expect(visible.locator('[data-map-selection]')).toContainText('R$ 58.000 em receita');
  await visible.getByRole('button', { name: 'Ampliar' }).press('Enter');
  await expect(visible.locator('[data-map-scale]')).toHaveText('125%');
  const planner = section('Planejamento de chamadas entre fusos');
  await planner.getByLabel('Duração da chamada').selectOption({ label: '1 hora' });
  await planner.getByLabel('Fuso de exibição').selectOption({ label: 'São Paulo' });
  await planner.getByLabel('Horário em UTC').selectOption({ label: '15:30' });
  await expect(planner.getByRole('status')).toContainText('12:30–13:30 · São Paulo');
  const directory = section('Diretório de clientes');
  await directory.getByLabel('Buscar cliente').fill('mare');
  await expect(directory.getByRole('rowheader')).toHaveText('Maré');
  await directory.getByRole('checkbox', { name: 'Selecionar clientes visíveis' }).check();
  await expect(directory.getByRole('checkbox', { name: 'Selecionar Maré' })).toBeChecked();
  const calls = section('Próximas chamadas');
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    calls.getByRole('button', { name: 'Baixar convite de Aurora' }).press('Enter'),
  ]);
  assert.equal(download.suggestedFilename(), 'chamada-aurora.ics');
  assert.match(await readFile(await download.path(), 'utf8'), /DTSTART:20261211T140000Z/);
}

async function checkCommerceExamples(page, family) {
  const section = name => page.getByRole('heading', { name, exact: true }).locator('..');
  if (family === indicatorDashboard) {
    const schedule = section('Cronograma de projetos por área');
    await schedule.getByLabel('Área do projeto').selectOption('Digital');
    await expect(schedule.getByRole('rowheader')).toHaveText(['Aurora', 'Alameda']);
    const margin = section('Rentabilidade por projeto');
    await margin.getByLabel('Escopo da rentabilidade').selectOption('Somente estouros');
    await margin.getByLabel('Ordenar rentabilidade').selectOption('Maior estouro');
    await expect(margin.getByRole('rowheader')).toHaveText(['Aurora', 'Horizonte']);
    const capacity = section('Capacidade da equipe');
    await capacity.getByLabel('Distribuição da capacidade').selectOption({ label: 'Rebalancear' });
    await expect(capacity.locator('[data-dashboard-panel="1"]')).toBeVisible();
    return;
  }
  if (family === categoriesPage) {
    const tree = section('Taxonomia de produtos');
    await tree.getByRole('button', { name: 'Expandir grupos' }).press('Enter');
    await tree.getByRole('checkbox', { name: 'Selecionar todas as subcategorias' }).check();
    await expect(tree.getByRole('checkbox', { name: 'Acessórios' })).toBeChecked();
    const name = tree.getByLabel('Nome da subcategoria');
    await name.fill('Acessórios de viagem');
    await tree.getByRole('button', { name: 'Adicionar subcategoria' }).press('Enter');
    const edit = tree.getByRole('button', { name: 'Editar Acessórios de viagem' });
    await expect(edit).toBeFocused();
    await edit.press('Enter');
    await name.fill('Acessórios urbanos');
    await tree.getByRole('button', { name: 'Salvar subcategoria' }).press('Enter');
    await expect(tree.getByRole('button', { name: 'Editar Acessórios urbanos' })).toBeFocused();
    const directory = section('Diretório de categorias');
    await directory.getByLabel('Publicação das categorias').selectOption('Ocultas');
    await directory.getByLabel('Buscar categoria').fill('kits');
    await expect(directory.getByRole('rowheader')).toHaveText('Kits sazonais');
    return;
  }
  await page.getByLabel('Nome do produto').fill('Bolsa Aurora');
  await page.getByLabel('Slug do produto').fill('bolsa-aurora');
  await page.getByLabel('Preço de venda (R$)').fill('149.90');
  await page.getByLabel('SKU', { exact: true }).fill('NX-042');
  const preview = section('Prévia do produto');
  await preview.getByRole('button', { name: 'Simular publicação' }).press('Enter');
  await expect(preview.getByRole('status')).toContainText('condições pendentes');
  await page.getByLabel('Texto alternativo · Principal').fill('Bolsa azul de frente');
  await page.getByLabel('Imagem · Principal').setInputFiles({
    name: 'amostra.png', mimeType: 'image/png',
    buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j1ZkAAAAASUVORK5CYII=', 'base64'),
  });
  await expect(preview.getByRole('img', { name: 'Bolsa azul de frente' })).toBeVisible();
  await page.getByRole('button', { name: 'Gerar combinações' }).press('Enter');
  const variant = page.getByRole('spinbutton', { name: 'Estoque de P · Azul' });
  await variant.fill('12');
  await page.getByRole('button', { name: 'Gerar combinações' }).press('Enter');
  await expect(variant).toHaveValue('12');
  await page.getByRole('button', { name: 'Aumentar estoque' }).press('Enter');
  await expect(page.getByLabel('Quantidade em estoque')).toHaveValue('1');
  await preview.getByRole('button', { name: 'Simular publicação' }).press('Enter');
  await expect(preview.getByRole('status')).toHaveText('Publicação simulada para Bolsa Aurora.');
}

async function checkRecordExamples(page, family) {
  const records = page.locator('[data-nexus-records]');
  const count = records.getByRole('status');
  const dialog = records.getByRole('dialog');
  if (family === productListPage) {
    await expect(count).toHaveText('Exibindo 1–4 de 9.');
    await records.getByRole('button', { name: 'Página seguinte' }).press('Enter');
    await expect(count).toHaveText('Exibindo 5–8 de 9.');
    await records.getByLabel('Disponibilidade').selectOption('Estoque baixo');
    await records.getByRole('combobox', { name: 'Situação dos produtos' }).selectOption('Ativos');
    await records.getByLabel('Ordenar produtos').selectOption('Maior estoque');
    await expect(records.getByRole('rowheader')).toHaveText(['Carteira Norte', 'Mochila Horizonte']);
    await records.getByRole('checkbox', { name: 'SKU' }).uncheck();
    await expect(records.getByRole('columnheader', { name: 'SKU' })).toHaveCount(0);
    const menu = records.getByText('Ações de Carteira Norte', { exact: true });
    await menu.press('Enter');
    await records.getByRole('button', { name: 'Arquivar produto' }).press('Enter');
    await expect(count).toContainText('Carteira Norte foi arquivado.');
    await expect(records.getByRole('combobox', { name: 'Situação dos produtos' })).toBeFocused();
    await expect(records.getByRole('rowheader')).toHaveText('Mochila Horizonte');
    return;
  }
  if (family === productGridPage) {
    await records.getByRole('button', { name: 'Carregar mais produtos' }).press('Enter');
    await expect(count).toHaveText('Exibindo 1–8 de 9.');
    await records.getByRole('searchbox').fill('nx-022');
    await expect(records.getByRole('heading', { name: 'Caderno Maré' })).toBeVisible();
    await records.getByText('Ações de Caderno Maré', { exact: true }).press('Enter');
    const preview = records.getByRole('button', { name: 'Prévia rápida de Caderno Maré' });
    await preview.press('Enter');
    await expect(dialog.getByRole('heading', { name: 'Caderno Maré' })).toBeVisible();
    await expect(dialog.getByText(/NX-022/)).toBeVisible();
    await dialog.getByRole('button', { name: 'Fechar detalhes' }).press('Escape');
    await expect(preview).toBeFocused();
    return;
  }
  await records.getByRole('button', { name: 'Página seguinte' }).press('Enter');
  await records.getByLabel('Exibição dos projetos').selectOption('Lista');
  await expect(records.locator('.nexus-record-list-layout')).toBeVisible();
  await expect(count).toHaveText('Exibindo 5–8 de 8.');
  await records.getByLabel('Situação dos projetos').selectOption('Em revisão');
  await records.getByLabel('Tipo de trabalho').selectOption('Embalagem');
  await expect(count).toHaveText('Exibindo 1–1 de 1.');
  await records.getByText('Ações de Farol', { exact: true }).press('Enter');
  await records.getByRole('button', { name: 'Detalhes de Farol' }).press('Enter');
  await expect(dialog.getByText(/Rui Lima · prazo 18\/12/)).toBeVisible();
  await dialog.getByRole('button', { name: 'Fechar detalhes' }).press('Enter');
  await expect(records.getByRole('button', { name: 'Detalhes de Farol' })).toBeFocused();
}

async function checkTransactionExamples(page, family) {
  const records = page.locator('[data-nexus-records]');
  const section = name => page.getByRole('heading', { name, exact: true }).locator('..');
  if (family === transactionsPage) {
    await records.getByLabel('Meio de pagamento').selectOption('Pix');
    await records.getByLabel('Situação do pagamento').selectOption('Pagas');
    await records.getByLabel('Ordenar transações').selectOption('Maior valor');
    await expect(records.getByRole('rowheader')).toHaveText(['TX-706', 'TX-708']);
    const [download] = await Promise.all([
      page.waitForEvent('download'), records.getByRole('button', { name: 'Exportar transações em CSV' }).press('Enter'),
    ]);
    assert.equal(download.suggestedFilename(), 'transacoes-nexus.csv');
    const csv = await readFile(await download.path(), 'utf8');
    assert.match(csv, /TX-706/);
    assert.match(csv, /TX-708/);
    assert.doesNotMatch(csv, /TX-702/);
    return;
  }
  if (family === transactionDetailPage) {
    const payment = section('Detalhes e ações do pagamento fictício');
    const refund = payment.getByRole('button', { name: 'Simular reembolso' });
    await refund.press('Enter');
    const dialog = payment.getByRole('dialog');
    await dialog.getByRole('button', { name: 'Cancelar' }).press('Enter');
    await expect(refund).toBeFocused();
    await expect(payment.locator('[data-sale-payment-state]')).toHaveText('Paga');
    await refund.press('Enter');
    await dialog.getByRole('button', { name: 'Confirmar reembolso' }).press('Enter');
    await expect(payment.locator('[data-sale-payment-state]')).toHaveText('Reembolsada');
    await expect(refund).toHaveAttribute('aria-disabled', 'true');
    const [invoice] = await Promise.all([
      page.waitForEvent('download'), payment.getByRole('button', { name: 'Baixar fatura' }).press('Enter'),
    ]);
    assert.equal(invoice.suggestedFilename(), 'fatura-TX-701.html');
    assert.match(await readFile(await invoice.path(), 'utf8'), /Total: R\$ 390/);
    await records.getByLabel('Categoria do histórico').selectOption('Webhooks');
    const event = records.getByRole('button', { name: 'Detalhes de Notificação entregue' });
    await event.press('Enter');
    await expect(records.getByRole('dialog')).toContainText('Evento fictício sinalizado como entregue.');
    await page.keyboard.press('Escape');
    await expect(event).toBeFocused();
    return;
  }
  const applications = section('Fila de inscrições fictícias');
  await applications.getByRole('button', { name: 'Aprovar Casa Tejo' }).press('Enter');
  await expect(applications.getByRole('row', { name: /Casa Tejo/ })).toContainText('Aprovada');
  await applications.getByRole('button', { name: 'Rejeitar Estúdio Ria' }).press('Enter');
  await expect(applications.getByRole('row', { name: /Estúdio Ria/ })).toContainText('Rejeitada');
  await records.getByRole('button', { name: 'Página seguinte' }).press('Enter');
  await expect(records.getByRole('status')).toHaveText('Exibindo 5–8 de 8.');
  await records.getByLabel('País da loja').selectOption('Portugal');
  await records.getByLabel('Situação da loja').selectOption('Ativas');
  await records.getByLabel('Ordenar lojas').selectOption('Nota');
  await expect(records.getByRole('rowheader')).toHaveText(['Casa Maré', 'Vértice Lab']);
}

async function checkSellerMailExamples(page, family) {
  const section = name => page.getByRole('heading', { name, exact: true }).locator('..');
  if (family === sellerDetailPage) {
    const profile = section('Perfil da loja');
    await profile.getByRole('button', { name: 'Simular suspensão' }).press('Enter');
    await expect(profile.getByRole('status')).toHaveText('Suspensão simulada.');
    await profile.getByRole('button', { name: 'Restaurar loja' }).press('Enter');
    await expect(profile.getByRole('status')).toHaveText('Loja reativada nesta demonstração.');
    const products = section('Produtos da loja');
    await products.getByLabel('Estado dos produtos da loja').selectOption('Estoque baixo');
    await expect(products.getByRole('rowheader')).toHaveText('Caderno Maré');
    await products.getByRole('button', { name: 'Repor Caderno Maré' }).press('Enter');
    await expect(products.getByRole('status')).toContainText('Nenhum resultado');
    const activity = section('Atividade e notas internas');
    await activity.getByLabel('Nova nota').fill('Conferir a previsão.');
    await activity.getByRole('button', { name: 'Adicionar nota' }).press('Enter');
    await expect(activity.getByText('Conferir a previsão.', { exact: true })).toBeVisible();
    await expect(activity.getByLabel('Tipo de atividade')).toHaveValue('Notas');
    return;
  }
  if (family === reviewsPage) {
    await page.getByRole('button', { name: '5 estrelas · 64' }).press('Enter');
    const reviews = section('Lista de avaliações');
    await expect(reviews.getByRole('rowheader')).toHaveText(['R-44', 'R-39']);
    await reviews.getByRole('checkbox', { name: 'Selecionar nesta página' }).check();
    await expect(reviews.getByRole('checkbox', { name: 'Selecionar R-44' })).toBeChecked();
    await reviews.getByLabel('Estado das avaliações').selectOption('Com fotos');
    await expect(reviews.getByRole('rowheader')).toHaveText('R-44');
    const queue = section('Fila fictícia de moderação');
    await queue.getByRole('button', { name: 'Remover R-42' }).press('Enter');
    await expect(queue.getByRole('status')).toHaveText('R-42 · Removida.');
    return;
  }
  const list = section('Lista de conversas');
  const reader = section('Leitura e composição de conversa');
  const folders = page.getByRole('navigation', { name: 'Pastas do correio' });
  const subject = 'Revisão do projeto Aurora';
  await list.getByRole('button', { name: 'Favoritar ' + subject }).press('Enter');
  await folders.getByRole('button', { name: 'Favoritas' }).press('Enter');
  await expect(list.getByRole('status')).toHaveText('Favoritas · 1 conversa');
  await list.getByRole('button', { name: subject, exact: true }).press('Enter');
  await expect(reader.getByRole('heading', { name: subject })).toBeFocused();
  const [download] = await Promise.all([
    page.waitForEvent('download'), reader.getByRole('button', { name: 'Baixar proposta-aurora.txt' }).press('Enter'),
  ]);
  assert.match(await readFile(await download.path(), 'utf8'), /Revisão do projeto Aurora/);
  await reader.getByLabel('Modo da mensagem').selectOption('Encaminhar');
  await reader.getByLabel('Destinatário fictício').fill('teste@example.invalid');
  await reader.getByLabel('Mensagem', { exact: true }).fill('Ver proposta.');
  await reader.getByRole('button', { name: 'Simular envio' }).press('Enter');
  await expect(reader.getByRole('status')).toContainText('Envio simulado · Encaminhar');
  await reader.getByRole('button', { name: 'Arquivar conversa' }).press('Enter');
  await folders.getByRole('button', { name: 'Arquivo' }).press('Enter');
  await expect(list.getByRole('button', { name: subject, exact: true })).toBeVisible();
}

async function checkApplicationExamples(page, family) {
  if (family === filePage) {
    const list = page.locator('[data-file-list]');
    const details = page.locator('[data-file-details]');
    await list.getByLabel('Exibição dos arquivos').selectOption('Grade');
    await list.getByRole('button', { name: 'Favoritar Proposta Aurora.txt' }).press('Enter');
    await page.getByRole('button', { name: 'Favoritos', exact: true }).press('Enter');
    await expect(list.getByRole('status')).toHaveText('1 arquivo.');
    await list.getByRole('button', { name: 'Proposta Aurora.txt', exact: true }).press('Enter');
    await expect(details.getByRole('heading', { name: 'Proposta Aurora.txt' })).toBeFocused();
    await details.getByLabel('Estado do arquivo').selectOption('Aprovado');
    await details.getByText('Histórico de versões', { exact: true }).press('Enter');
    await expect(details.getByText('Estado atualizado para Aprovado.', { exact: true })).toBeVisible();
    await details.getByRole('button', { name: 'Restaurar versão inicial' }).press('Enter');
    await expect(details.getByLabel('Estado do arquivo')).toHaveValue('Em revisão');
    await details.getByLabel('Comentário').fill('Validar a proposta.');
    await details.getByRole('button', { name: 'Adicionar comentário' }).press('Enter');
    await expect(details.getByText('Validar a proposta.', { exact: true })).toBeVisible();
    await details.getByRole('button', { name: 'Mover arquivo para lixeira' }).press('Enter');
    await page.getByRole('button', { name: 'Lixeira', exact: true }).press('Enter');
    await expect(list.getByRole('button', { name: 'Proposta Aurora.txt', exact: true })).toBeVisible();
    return;
  }
  if (family === posPage) {
    const sale = page.locator('[data-pos-sale]');
    await page.getByLabel('Leitura simulada de SKU').fill('NX-027');
    await page.getByRole('button', { name: 'Ler SKU' }).press('Enter');
    await expect(sale.locator('[data-pos-total]')).toHaveText(/89,00/);
    await sale.getByLabel('Cliente da venda').fill('Cliente exemplo');
    await sale.getByLabel('Código promocional').fill('NEXUS10');
    await sale.getByRole('button', { name: 'Aplicar código' }).press('Enter');
    await expect(sale.locator('[data-pos-total]')).toHaveText(/80,10/);
    await sale.getByRole('button', { name: 'Segurar venda' }).press('Enter');
    await expect(sale.locator('[data-pos-total]')).toHaveText(/0,00/);
    await sale.getByRole('button', { name: 'Retomar venda' }).press('Enter');
    await expect(sale.getByLabel('Cliente da venda')).toHaveValue('Cliente exemplo');
    await expect(sale.locator('[data-pos-total]')).toHaveText(/80,10/);
    await sale.getByLabel('Meio de pagamento da venda').selectOption('Cartão');
    await sale.getByRole('button', { name: 'Finalizar venda fictícia' }).press('Enter');
    await expect(sale.getByRole('status')).toContainText(/80,10 por Cartão concluída/);
    return;
  }
  const threads = page.locator('[data-chat-list]');
  const chat = page.locator('[data-chat-thread]');
  await threads.getByLabel('Tipo de conversa').selectOption('Fixados');
  await expect(threads.getByRole('button', { name: 'Operações', exact: true })).toBeVisible();
  await threads.getByRole('button', { name: 'Operações', exact: true }).press('Enter');
  await expect(chat.getByRole('heading', { name: 'Operações' })).toBeFocused();
  await chat.getByRole('button', { name: 'Responder à mensagem 1' }).press('Enter');
  await chat.getByLabel('Mensagem do chat').fill('Revisão confirmada.');
  await chat.getByLabel('Anexar arquivo à mensagem').setInputFiles({ name: 'resumo.txt', mimeType: 'text/plain', buffer: Buffer.from('Resumo local') });
  await chat.getByRole('button', { name: 'Adicionar mensagem local' }).press('Enter');
  await expect(chat.getByText('Você · Revisão confirmada.', { exact: false })).toBeVisible();
  const [download] = await Promise.all([
    page.waitForEvent('download'), chat.getByRole('button', { name: 'Baixar resumo.txt' }).press('Enter'),
  ]);
  assert.equal(await readFile(await download.path(), 'utf8'), 'Resumo local');
  await chat.getByRole('button', { name: 'Desafixar conversa' }).press('Enter');
  await expect(threads.getByRole('button', { name: 'Operações', exact: true })).toHaveCount(0);
  await threads.getByLabel('Nome da nova conversa').fill('Planejamento');
  await threads.getByRole('button', { name: 'Novo chat' }).press('Enter');
  await expect(chat.getByRole('heading', { name: 'Planejamento' })).toBeFocused();
}

async function checkPlanningExamples(page, family) {
  if (family === publicationsPage) {
    const editorial = page.locator('[data-editorial]');
    await editorial.getByLabel('Canal editorial').selectOption('Blog');
    await expect(editorial.getByRole('status')).toContainText('1 publicação');
    await expect(editorial.getByText('Guia de lançamento', { exact: true })).toBeVisible();
    await editorial.getByRole('button', { name: 'Próxima semana' }).press('Enter');
    await expect(editorial.getByText('Tendências de janeiro', { exact: true })).toBeVisible();
    await editorial.getByLabel('Estado editorial').selectOption('Publicadas');
    await expect(editorial.getByText('Resumo de novembro', { exact: true })).toBeVisible();
    const review = page.locator('[data-editorial-review]');
    await review.getByRole('button', { name: 'Aprovar Guia de marca' }).press('Enter');
    await expect(review.getByRole('status')).toHaveText('Guia de marca · Aprovada.');
    return;
  }
  if (family === agendaPage) {
    const calendar = page.locator('[data-agenda-calendar]');
    await page.getByLabel('Pessoa da agenda').selectOption('Lia');
    await calendar.getByLabel('Modo da agenda').selectOption('Semana');
    await expect(calendar.getByRole('button', { name: /Reunião Aurora/ })).toBeVisible();
    await calendar.getByRole('button', { name: 'Próximo período' }).press('Enter');
    const event = calendar.getByRole('button', { name: /Planejamento da equipe/ });
    await event.press('Enter');
    const dialog = calendar.getByRole('dialog');
    await expect(dialog.getByRole('heading', { name: 'Planejamento da equipe' })).toBeVisible();
    await dialog.getByRole('button', { name: 'Fechar evento' }).press('Enter');
    await expect(dialog).toBeHidden();
    await expect(event).toBeFocused();
    await calendar.getByRole('button', { name: 'Hoje', exact: true }).press('Enter');
    await calendar.getByLabel('Modo da agenda').selectOption('Dia');
    await expect(calendar.getByRole('button', { name: /Reunião Aurora/ })).toBeVisible();
    return;
  }
  const records = page.locator('[data-nexus-records]');
  await records.getByRole('button', { name: 'Página seguinte' }).press('Enter');
  await expect(records.getByRole('status')).toHaveText('Exibindo 5–7 de 7.');
  await records.getByLabel('Densidade da tabela').selectOption('Compacta');
  await expect(records.getByRole('table')).toHaveClass(/nexus-record-compact/);
  await records.getByLabel('Responsável do registro').selectOption('Lia');
  await records.getByLabel('Estado do registro').selectOption('Ativos');
  await expect(records.getByRole('rowheader')).toHaveText(['Aurora Studio', 'Canto Verde']);
  await records.getByRole('checkbox', { name: 'Selecionar registros nesta página' }).check();
  await expect(records.getByRole('checkbox', { name: 'Selecionar Aurora Studio' })).toBeChecked();
  await records.getByText('Ações de Aurora Studio', { exact: true }).press('Enter');
  await records.getByRole('button', { name: 'Detalhes de Aurora Studio' }).press('Enter');
  await expect(records.getByRole('dialog')).toContainText('Lia · Varejo');
  await page.keyboard.press('Escape');
  await expect(records.getByRole('button', { name: 'Detalhes de Aurora Studio' })).toBeFocused();
}

async function checkInvoiceAuth(page, family) {
  if (family === newInvoicePage) {
    const origin = page.getByRole('combobox', { name: 'Origem da fatura', exact: true });
    const apply = page.getByRole('button', { name: 'Aplicar origem da fatura' });
    await origin.selectOption('Duplicação');
    await page.getByLabel('Fatura que será duplicada').selectOption({ label: 'NX-1042' });
    await apply.press('Enter');
    await expect(page.getByLabel('Descrição do item 1')).toHaveValue('Pesquisa de produto');
    await origin.selectOption('Orçamento');
    await apply.press('Enter');
    await expect(page.getByLabel('Projeto da fatura')).toHaveValue('Campanha Aurora');
    await page.getByRole('button', { name: 'Adicionar Deslocamento', exact: true }).press('Enter');
    await expect(page.getByLabel('Descrição do item 3')).toHaveValue('Deslocamento');
    await page.getByLabel('Tipo de desconto').selectOption('Percentual');
    await page.getByLabel('Valor do desconto').fill('10');
    await page.getByLabel('Tratamento tributário').selectOption('Alíquota padrão');
    await expect(page.locator('[data-invoice-total]')).toContainText('394,20');
    await page.getByLabel('Tipo de desconto').selectOption('Valor fixo');
    await page.getByLabel('Valor do desconto').fill('15');
    await expect(page.locator('[data-invoice-total]')).toContainText('420,00');
    await page.getByLabel('Conta bancária fictícia').selectOption('Conta em NOK');
    await page.getByRole('button', { name: 'Inserir agradecimento' }).press('Enter');
    await page.getByRole('button', { name: 'Criar fatura fictícia' }).press('Enter');
    await expect(page.locator('[data-invoice-feedback="edit"]')).toContainText('Fatura fictícia criada');
    await expect(page.getByRole('link', { name: 'Abrir a prévia da fatura' })).toBeVisible();
    await expect(page.locator('[data-invoice-origin-controls]')).toBeHidden();
    return;
  }

  const carousel = page.locator('[data-nexus-carousel]');
  await expect(carousel.getByRole('heading', { name: 'Projetos do estúdio' })).toBeVisible();
  await carousel.getByRole('button', { name: 'Próximo', exact: true }).press('Enter');
  await expect(carousel.getByRole('heading', { name: 'Conversa com a equipe' })).toBeVisible();
  await carousel.getByRole('button', { name: 'Próximo', exact: true }).press('Enter');
  await expect(carousel.getByRole('heading', { name: 'Carteira de faturas' })).toBeVisible();
  await carousel.getByRole('button', { name: 'Anterior', exact: true }).press('Enter');
  await expect(carousel.getByRole('heading', { name: 'Conversa com a equipe' })).toBeVisible();
  await carousel.getByRole('button', { name: 'Iniciar reprodução', exact: true }).press('Enter');
  await carousel.getByRole('button', { name: 'Pausar reprodução', exact: true }).press('Enter');

  const feedback = page.locator('[data-auth-status="form"]');
  await page.getByRole('button', { name: 'Google', exact: true }).press('Enter');
  await expect(page.locator('[data-auth-status="providers"]')).toContainText('Google');
  if (family === loginPage) {
    const email = page.getByLabel('E-mail de teste');
    const password = page.getByLabel('Senha de teste');
    const send = page.getByRole('button', { name: 'Simular link por e-mail' });
    await send.press('Enter');
    await expect(email).toBeFocused();
    await expect(page.locator('[data-auth-status="providers"]')).toHaveText('Preencha um e-mail de exemplo para simular o link.');
    await email.fill('lia@example.invalid');
    await password.fill('incorreta');
    await page.getByRole('button', { name: 'Mostrar senha', exact: true }).press('Enter');
    await expect(password).toHaveAttribute('type', 'text');
    const enter = page.getByRole('button', { name: 'Entrar na demonstração' });
    await enter.press('Enter');
    await expect(feedback).toContainText('Use o e-mail e a senha de teste');
    await password.fill('demo-nexus-2026');
    await page.getByLabel('Manter sessão de demonstração').check();
    await enter.press('Enter');
    await expect(feedback).toHaveText('Entrada fictícia concluída.');
    await expect(password).toHaveValue('');
    await expect(password).toHaveAttribute('type', 'password');
    await send.press('Enter');
    await expect(page.locator('[data-auth-status="providers"]')).toHaveText('Link por e-mail simulado nesta página.');
    await page.getByRole('button', { name: 'Encerrar sessão fictícia' }).press('Enter');
    await expect(feedback).toHaveText('Sessão fictícia encerrada.');
    return;
  }

  const wizard = page.locator('[data-nexus-wizard]');
  const next = wizard.getByRole('button', { name: 'Avançar' });
  await wizard.getByLabel('Nome para o assistente').fill('Lia de teste');
  await next.press('Enter');
  await wizard.getByLabel('Nome do estúdio fictício').fill('Estúdio de exemplo');
  await next.press('Enter');
  await wizard.getByLabel('Pessoas na equipe fictícia').fill('3');
  await next.press('Enter');
  await expect(wizard.locator('[data-wizard-value="wizard-studio"]')).toHaveText('Estúdio de exemplo');
  await wizard.getByRole('button', { name: 'Concluir' }).press('Enter');
  await expect(page.locator('[data-auth-status="wizard"]')).toHaveText('Configuração fictícia da conta concluída.');
  await page.getByLabel('Nome de exemplo').fill('Lia de teste');
  await page.getByLabel('E-mail de cadastro fictício').fill('lia@example.invalid');
  await page.getByLabel('Senha fictícia de cadastro').fill('senha-de-exemplo');
  await page.getByLabel('Aceito os termos da demonstração').check();
  await page.getByLabel('Incluir preferência por novidades').check();
  await page.getByRole('button', { name: 'Concluir cadastro fictício' }).press('Enter');
  await expect(feedback).toHaveText('Cadastro fictício concluído. Preferência por novidades registrada nesta página.');
  await expect(page.getByLabel('Senha fictícia de cadastro')).toHaveValue('');
}

async function checkAuthRecovery(page, family) {
  const feedback = page.locator('[data-auth-recovery-status]');
  const next = page.locator('[data-auth-recovery-next] a');
  const location = new URL(page.url());
  const filename = location.pathname.split('/').at(-1);
  const linkTo = target => filename.endsWith('.html')
    ? './' + (filename.startsWith('nexus-') ? 'nexus-' : '') + target.id + '.html'
    : target.route;
  if (family === verifyEmailPage) {
    const code = page.getByLabel('Código de seis dígitos');
    const verify = page.getByRole('button', { name: 'Verificar código' });
    const resend = page.getByRole('button', { name: 'Simular reenvio' });
    await expect(next).toBeHidden();
    await code.fill('123');
    await verify.press('Enter');
    assert.equal(await code.evaluate(field => field.validity.patternMismatch), true);
    await code.fill('123456');
    await verify.press('Enter');
    await expect(feedback).toContainText('Código incorreto');
    await expect(code).toBeFocused();
    await expect(code).toHaveAttribute('aria-invalid', 'true');
    await expect(code).toHaveAttribute('aria-errormessage', 'auth-verify-feedback');
    await resend.press('Enter');
    await expect(code).toHaveValue('');
    await expect(code).not.toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByRole('button', { name: 'Aguarde 5 segundos' })).toBeDisabled();
    await expect(feedback).toContainText('Reenvio simulado');
    await page.locator('summary').filter({ hasText: 'Ajuda com o código' }).press('Enter');
    const sample = page.getByText('204816', { exact: true });
    await expect(sample).toBeVisible();
    await code.fill(await sample.innerText());
    await verify.press('Enter');
    await expect(feedback).toHaveText('E-mail fictício verificado.');
    await expect(next).toBeVisible();
    await expect(next).toHaveAttribute('href', linkTo(resetPasswordPage));
    await expect(resend).toBeEnabled({ timeout: 8000 });
    await code.fill('123456');
    await expect(next).toBeHidden();
    return;
  }
  if (family === resetPasswordPage) {
    const password = page.getByLabel('Nova senha fictícia');
    const confirmation = page.getByLabel('Confirme a nova senha');
    const submit = page.getByRole('button', { name: 'Redefinir senha fictícia' });
    const show = page.getByRole('button', { name: 'Mostrar senha' });
    const sample = page.getByRole('button', { name: 'Preencher senha de exemplo' });
    await sample.press('Enter');
    await expect(password).toHaveValue('demo-nexus-2026');
    await expect(confirmation).toHaveValue('demo-nexus-2026');
    await confirmation.fill('outra-senha-ficticia');
    await show.press('Enter');
    await expect(show).toHaveAttribute('aria-pressed', 'true');
    await expect(password).toHaveAttribute('type', 'text');
    await expect(confirmation).toHaveAttribute('type', 'text');
    await submit.press('Enter');
    await expect(feedback).toHaveText('As senhas devem coincidir.');
    await expect(confirmation).toBeFocused();
    await expect(confirmation).toHaveAttribute('aria-invalid', 'true');
    await expect(confirmation).toHaveAttribute('aria-errormessage', 'auth-reset-feedback');
    await page.getByLabel('Encerrar outras sessões fictícias').check();
    await expect(confirmation).toHaveAttribute('aria-invalid', 'true');
    await expect(feedback).toHaveText('As senhas devem coincidir.');
    await sample.press('Enter');
    await page.getByLabel('Encerrar outras sessões fictícias').check();
    await submit.press('Enter');
    await expect(feedback).toContainText('Encerramento de outras sessões simulado.');
    await expect(show).toHaveAttribute('aria-pressed', 'false');
    await expect(password).toHaveValue('');
    await expect(confirmation).toHaveValue('');
    await expect(password).toHaveAttribute('type', 'password');
    await expect(confirmation).toHaveAttribute('type', 'password');
    return;
  }
  const email = page.getByLabel('E-mail de recuperação fictício');
  const send = page.getByRole('button', { name: 'Simular link de recuperação' });
  const text = page.getByRole('button', { name: 'Simular mensagem de texto' });
  await email.fill('lia@example.com');
  await send.press('Enter');
  await expect(feedback).toContainText('terminado em example.invalid');
  await expect(email).toBeFocused();
  await expect(next).toBeHidden();
  await email.fill('lia@example.invalid');
  await send.press('Enter');
  await expect(feedback).toContainText('Link de recuperação simulado');
  await expect(next).toBeVisible();
  await expect(next).toHaveAttribute('href', linkTo(verifyEmailPage));
  await text.press('Enter');
  await expect(feedback).toHaveText('Mensagem de texto simulada nesta página.');
  await expect(next).toBeHidden();
}

async function checkCheckoutListing(page, family) {
  if (family === twoStepPage) {
    const code = page.getByLabel('Código do método escolhido');
    const confirm = page.getByRole('button', { name: 'Confirmar segunda etapa' });
    const status = page.locator('[data-auth-two-step-status]');
    await page.locator('summary').filter({ hasText: 'Ajuda com a verificação' }).press('Enter');
    const sample = page.locator('[data-auth-two-step-sample]');
    await expect(sample).toHaveText('310482');
    await code.fill('310482');
    await confirm.press('Enter');
    await expect(status).toHaveText('Segunda etapa confirmada.');
    await page.getByLabel('Notificação push').check();
    await expect(sample).toHaveText('580631');
    await code.fill('310482');
    await confirm.press('Enter');
    await expect(status).toHaveText('Código incorreto para este método.');
    await expect(code).toBeFocused();
    await expect(code).toHaveAttribute('aria-errormessage', 'auth-two-step-feedback');
    await page.getByLabel('Confiar neste dispositivo na demonstração').press('Space');
    await expect(code).toHaveAttribute('aria-invalid', 'true');
    await expect(status).toHaveText('Código incorreto para este método.');
    await page.getByLabel('SMS', { exact: true }).check();
    await expect(code).not.toHaveAttribute('aria-invalid', 'true');
    await expect(code).toHaveValue('');
    await expect(sample).toHaveText('942075');
    await code.fill('942075');
    await page.getByLabel('Confiar neste dispositivo na demonstração').check();
    await confirm.press('Enter');
    await expect(status).toContainText('Confiança no dispositivo registrada');
    await expect(code).toHaveValue('');
    return;
  }
  const next = page.getByRole('button', { name: 'Avançar' });
  const finish = page.getByRole('button', { name: 'Concluir' });
  const status = page.locator('[data-wizard-status]');
  const value = key => page.locator('[data-catalog-wizard-value="' + key + '"]');
  if (family === checkoutPage) {
    await page.getByLabel('Quantidade de kits').fill('0');
    await next.press('Enter');
    await expect(status).toHaveText('Revise os campos da etapa 1.');
    await page.getByLabel('Quantidade de kits').fill('3');
    await next.press('Enter');
    await expect(page.locator('[data-step-heading]:visible')).toBeFocused();
    await page.getByLabel('Forma de entrega').selectOption('delivery');
    await expect(value('total').last()).toHaveText(/156,00/);
    await next.press('Enter');
    await page.getByLabel('Pagamento de teste').selectOption('pix');
    await next.press('Enter');
    await expect(value('payment')).toHaveText('Pix simulado');
    await expect(value('total').first()).toHaveText(/156,00/);
    await next.press('Enter');
    await finish.press('Enter');
    await expect(status).toHaveText('Pedido fictício confirmado.');
    await expect(page.locator('[data-checkout-confirmation]')).toHaveText('Pedido fictício confirmado.');
    await page.getByRole('button', { name: 'Voltar', exact: true }).press('Enter');
    await expect(page.locator('[data-checkout-confirmation]')).toBeEmpty();
    return;
  }
  const progress = page.getByRole('progressbar', { name: 'Campos preenchidos' });
  await expect(progress).toHaveAttribute('value', '0');
  await page.getByLabel('Título do anúncio').fill('   ');
  await next.press('Enter');
  await expect(status).toHaveText('Revise os campos da etapa 1.');
  await page.getByLabel('Título do anúncio').fill('Estúdio de teste');
  await next.press('Enter');
  await page.getByLabel('Localização fictícia').selectOption('oliveiras');
  await next.press('Enter');
  await page.getByLabel('Área em metros quadrados').fill('48');
  await next.press('Enter');
  await page.getByLabel('Conjunto de fotos fictícias').selectOption('interior');
  await next.press('Enter');
  await page.getByLabel('Preço em reais').fill('2450.50');
  await expect(progress).toHaveAttribute('value', '5');
  await expect(value('title')).toHaveText('Estúdio de teste');
  await expect(value('district')).toHaveText('Vila das Oliveiras');
  await expect(value('area')).toHaveText('48 m²');
  await expect(value('photos')).toHaveText('Interior e planta');
  await expect(value('price')).toHaveText(/2\.450,50/);
  await next.press('Enter');
  await finish.press('Enter');
  await expect(status).toHaveText('Anúncio de exemplo publicado nesta demonstração.');
}

async function checkContextPanels(page, family) {
  const cards = page.locator('main section.component-example, main > section[aria-labelledby^="exemplo-"]');
  const card = id => page.locator('section#exemplo-' + id + ', section[aria-labelledby="exemplo-' + id + '"]');
  if (family === dealPage) {
    const next = page.getByRole('button', { name: 'Avançar', exact: true });
    const status = page.locator('[data-wizard-status]');
    await next.press('Enter');
    await expect(status).toHaveText('Revise os campos da etapa 1.');
    await page.getByLabel('Cliente da proposta').selectOption('mare');
    await next.press('Enter');
    await page.getByLabel('Escopo da proposta').fill('Revisão de identidade');
    await next.press('Enter');
    await page.getByLabel('Equipe da proposta').selectOption('design');
    await next.press('Enter');
    await page.getByLabel('Orçamento da proposta em reais').fill('2200.50');
    await next.press('Enter');
    await page.getByLabel('Prazo estimado').selectOption('15');
    await next.press('Enter');
    await expect(page.locator('[data-catalog-wizard-value="scope"]')).toHaveText('Revisão de identidade');
    await expect(page.locator('[data-catalog-wizard-value="budget"]')).toHaveText(/2\.200,50/);
    await expect(page.locator('[data-catalog-wizard-value="deadline"]')).toHaveText('15 dias');
    await page.getByRole('button', { name: 'Concluir' }).press('Enter');
    await expect(status).toHaveText('Proposta fictícia registrada.');
    return;
  }
  if (family === basicsPage) {
    await expect(cards).toHaveCount(23);
    await page.getByRole('checkbox', { name: 'Conferir acessibilidade' }).check();
    await expect(page.locator('[data-panel-state="tasks"]')).toHaveText('1 de 5 tarefas concluídas.');
    await page.getByLabel('Período das entregas').selectOption({label:'Mês'});
    await expect(page.locator('[data-panel-state="period"]')).toHaveText('24 entregas no período.');
    const follow = page.getByRole('button', { name: 'Seguir Ana' });
    await follow.press('Enter');
    await expect(follow).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'Exibir conteúdo carregado' }).press('Enter');
    await expect(page.locator('[data-panel-state="loading"]')).toHaveText('Três projetos carregados.');
    await page.getByRole('button', { name: 'Tentar novamente' }).press('Enter');
    await expect(page.locator('[data-panel-state="error"]')).toHaveText('Materiais de exemplo carregados.');
    await page.getByRole('button', { name: 'Ativar portal' }).press('Enter');
    await expect(page.locator('[data-panel-state="portal"]')).toHaveText('Portal fictício ativado.');
    await expect(page.getByRole('link', { name: 'Agenda do estúdio' })).toHaveAttribute('href', /(?:\/aplicacoes\/agenda|agenda\.html)$/);
    return;
  }

  await expect(cards).toHaveCount(18);
  const launchers = page.locator('[data-context-open]');
  for (const launcher of await launchers.all()) {
    await launcher.press('Enter');
    const open = page.getByRole('dialog');
    await expect(open).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(open).toBeHidden();
    await expect(launcher.locator('..').locator('[data-context-status]')).toHaveText('Diálogo fechado.');
    await expect(launcher).toBeFocused();
  }
  await page.getByRole('button', { name: 'Abrir confirmação' }).press('Enter');
  const open = page.getByRole('dialog');
  await page.keyboard.press('Control+k');
  await expect(open).toHaveCount(1);
  await expect(open).toHaveAccessibleName('Arquivar rascunho');
  const confirmation = open.getByLabel('Texto para confirmação');
  await confirmation.fill('INCORRETO');
  await open.getByRole('button', { name: 'Arquivar rascunho' }).press('Enter');
  await expect(open).toBeVisible();
  await confirmation.fill('ARQUIVAR');
  await open.getByRole('button', { name: 'Arquivar rascunho' }).press('Enter');
  await expect(card('confirmacao').locator('[data-context-status]')).toHaveText('Rascunho fictício arquivado.');

  await page.getByRole('button', { name: 'Abrir convites' }).press('Enter');
  const email = open.getByLabel('E-mail para convite');
  await email.fill('lia@example.com');
  await email.press('Enter');
  await expect(open.locator('[data-context-inline]')).toContainText('example.invalid');
  await email.fill('lia@example.invalid');
  await email.press('Enter');
  await open.getByRole('button', { name: 'Remover lia@example.invalid' }).press('Enter');
  await expect(open.getByRole('button', { name: 'Remover lia@example.invalid' })).toHaveCount(0);
  await email.fill('bia@example.invalid');
  await email.press('Enter');
  await open.getByLabel('Permissão do convite').selectOption({label:'Editor'});
  await open.getByRole('button', { name: 'Convidar', exact: true }).press('Enter');
  await expect(card('convite').locator('[data-context-status]')).toContainText('permissão de Editor');

  await page.getByRole('button', { name: 'Ampliar fotos' }).press('Enter');
  await open.getByRole('button', { name: 'Próximo' }).press('Enter');
  await expect(open.locator('[data-slide]:visible')).toHaveAttribute('aria-label', /Área de convivência/);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Configurar link' }).press('Enter');
  await open.getByLabel('Permissão do link').selectOption({label:'Pode editar'});
  await open.getByLabel('Validade do link').selectOption({label:'Trinta dias'});
  await expect(open.locator('[data-context-link]')).toContainText('acesso=edicao&validade=30-dias');
  await open.getByRole('button', { name: 'Concluir' }).press('Enter');

  await page.getByRole('button', { name: 'Agendar projeto' }).press('Enter');
  await open.getByRole('button', { name: 'Avançar' }).press('Enter');
  await open.getByRole('button', { name: 'Voltar' }).press('Enter');
  await expect(open.getByLabel('Projeto do agendamento')).toBeVisible();
  await open.getByRole('button', { name: 'Avançar' }).press('Enter');
  await open.getByRole('button', { name: 'Avançar' }).press('Enter');
  await open.getByRole('button', { name: 'Concluir' }).press('Enter');
  await expect(card('etapas').locator('[data-context-status]')).toHaveText('Agendamento fictício confirmado.');

  await page.getByRole('button', { name: 'Abrir comandos' }).press('Enter');
  await open.getByRole('searchbox').fill('cronograma');
  await expect(open.getByRole('button', { name: 'Abrir materiais' })).toBeHidden();
  await open.getByRole('searchbox').press('Enter');
  await expect(card('comandos').locator('[data-context-status]')).toHaveText('Ver cronograma selecionado.');

  await page.getByRole('button', { name: 'Remover item de exemplo' }).press('Enter');
  await open.getByRole('button', { name: 'Retirar item' }).press('Enter');
  await expect(page.locator('[data-context-undo-record]')).toBeHidden();
  await page.getByRole('button', { name: 'Desfazer' }).press('Enter');
  await expect(page.locator('[data-context-undo-record]')).toBeVisible();
  await expect(card('desfazer').locator('[data-context-status]')).toHaveText('Item de exemplo restaurado.');
}

async function checkFinalPanels(page, family) {
  const cards = page.locator('main section.component-example, main > section[aria-labelledby^="exemplo-"]');
  const card = id => page.locator('section#exemplo-' + id + ', section[aria-labelledby="exemplo-' + id + '"]');
  if (family === advancedPanelsPage) {
    await expect(cards).toHaveCount(17);
    await card('receita').locator('.nexus-chart-data summary').press('Enter');
    await expect(card('receita').locator('tbody tr')).toHaveCount(30);
    await page.getByLabel('Período da meta').selectOption({ label: 'Trimestre' });
    await expect(page.getByRole('progressbar', { name: 'Receita trimestral em R$ mil' })).toHaveAttribute('value', '186');
    await page.getByLabel('Indicador de produção').selectOption({ label: 'Horas' });
    await expect(card('comparacao').getByText('Horas', { exact: true }).filter({ visible: true }).last()).toBeVisible();
    const favorite = page.getByRole('button', { name: 'Favoritar projeto Aurora' });
    await favorite.press('Enter');
    await expect(favorite).toHaveAttribute('aria-pressed', 'true');
    const removeSeat = page.getByRole('button', { name: 'Remover vaga' });
    for (let index = 0; index < 4; index++) await removeSeat.press('Enter');
    await expect(removeSeat).toBeDisabled();
    await page.getByRole('button', { name: 'Adicionar vaga' }).press('Enter');
    await expect(page.locator('[data-seat-count]')).toHaveText('2');
    await page.getByLabel('Categoria da atividade').selectOption({ label: 'Comentários' });
    await expect(card('atividade').getByText('Bruno comentou a proposta.', { exact: true }).filter({ visible: true })).toBeVisible();
    await page.getByRole('button', { name: 'Vou revisar hoje.' }).press('Enter');
    await expect(page.getByRole('textbox', { name: 'Resposta à atividade' })).toHaveValue('Vou revisar hoje.');
    await page.getByRole('button', { name: 'Enviar resposta da atividade' }).press('Enter');
    await expect(card('resposta').getByRole('status')).toContainText('Vou revisar hoje.');
    await page.getByRole('button', { name: 'Marcar notificações como lidas' }).press('Enter');
    await expect(page.locator('[data-panel-unread]')).toHaveText('Nenhuma notificação não lida');
    await page.getByRole('button', { name: 'Dia seguinte' }).press('Enter');
    await expect(card('clima').getByRole('status')).toHaveText('17 de dezembro');
    return;
  }
  if (family === statisticalPanelsPage) {
    await expect(cards).toHaveCount(20);
    await expect(card('mes').locator('.nexus-dashboard-metric')).toHaveCount(4);
    await page.getByLabel('Situação dos projetos').selectOption({ label: 'Bloqueado' });
    await expect(card('status').getByText('Projeto bloqueado', { exact: true })).toBeVisible();
    await page.getByLabel('Tipo de ranking').selectOption({ label: 'Pessoas' });
    await expect(page.getByRole('table', { name: 'Ranking de pessoas' })).toBeVisible();
    await page.getByLabel('Equipe de produção').selectOption({ label: 'Pós-produção' });
    await expect(page.getByRole('progressbar', { name: 'Carga de pós-produção em horas' })).toHaveAttribute('value', '52');
    return;
  }
  if (family === analyticalPanelsPage) {
    await expect(cards).toHaveCount(11);
    await page.getByLabel('Métrica para comparar').selectOption({ label: 'Margem' });
    await expect(card('comparar').locator('[data-dashboard-panel="2"]')).toBeVisible();
    await page.getByLabel('Série de receita').selectOption({ label: 'Média móvel' });
    await expect(card('periodos').locator('[data-dashboard-panel="2"]')).toBeVisible();
    const warning = card('capacidade');
    await warning.getByText('Ver motivo', { exact: true }).press('Enter');
    await expect(warning.getByText('Duas entregas foram antecipadas para a mesma semana.', { exact: true })).toBeVisible();
    await warning.getByRole('button', { name: 'Reservar freelancer' }).press('Enter');
    await expect(warning.getByText('Reserva fictícia registrada.', { exact: true })).toBeVisible();
    await warning.getByRole('button', { name: 'Dispensar aviso' }).press('Enter');
    await expect(warning.getByRole('button', { name: 'Restaurar aviso' })).toBeFocused();
    await warning.getByRole('button', { name: 'Restaurar aviso' }).press('Enter');
    const forecast = page.locator('[data-panel-forecast]');
    const result = forecast.locator('[data-forecast-revenue]');
    await expect(result).toHaveText(/63\.000/);
    await forecast.getByLabel('Pessoas na equipe').fill('6');
    await forecast.getByLabel('Mudança de preço em %').fill('10');
    await forecast.getByLabel('Contratos recorrentes').fill('4');
    await expect(result).toHaveText(/85\.800/);
    await forecast.getByLabel('Pessoas na equipe').fill('0');
    await expect(result).toHaveText('—');
    await forecast.getByRole('button', { name: 'Restaurar cenário' }).press('Enter');
    await expect(result).toHaveText(/63\.000/);
    return;
  }
  await expect(cards).toHaveCount(16);
  const cover = card('revisao');
  await cover.getByRole('button', { name: 'Solicitar mudança' }).press('Enter');
  await expect(cover.getByRole('status')).toBeEmpty();
  await cover.getByLabel('Mudança solicitada').fill('Revisar a tipografia.');
  await cover.getByRole('button', { name: 'Solicitar mudança' }).press('Enter');
  await expect(cover.getByRole('status')).toContainText('Revisar a tipografia.');
  await cover.getByRole('button', { name: 'Aprovar capa' }).press('Enter');
  await expect(cover.locator('[data-panel-decision]')).toHaveText('Aprovada');
  await page.getByLabel('Substituto').selectOption({ label: 'Camila Moura' });
  await page.getByRole('button', { name: 'Aprovar ausência' }).press('Enter');
  await expect(card('ausencia').getByRole('status')).toContainText('Camila Moura');
  await page.getByRole('button', { name: 'Confirmo o prazo.' }).press('Enter');
  await expect(page.getByRole('textbox', { name: 'Resposta da conversa' })).toHaveValue('Confirmo o prazo.');
  await page.getByRole('button', { name: 'Enviar e concluir' }).press('Enter');
  await expect(card('mensagem').getByRole('status')).toContainText('Confirmo o prazo.');
  await page.getByLabel('Vagas na renovação').selectOption({ label: '8 vagas' });
  await page.getByRole('button', { name: 'Renovar plano' }).press('Enter');
  await expect(card('renovacao').getByRole('status')).toContainText('8 vagas');
  const project = card('confirmacao');
  const deleteProject = project.getByRole('button', { name: 'Excluir projeto fictício' });
  await project.getByLabel('Confirmação do projeto').fill('ERRADO');
  await deleteProject.press('Enter');
  await expect(project.locator('[data-panel-decision]')).toContainText('Ativo');
  await project.getByLabel('Confirmação do projeto').fill('AURORA');
  await deleteProject.press('Enter');
  await expect(project.locator('[data-panel-decision]')).toContainText('Excluído');
  const files = card('arquivos');
  await files.getByRole('button', { name: 'Excluir selecionados' }).press('Enter');
  await expect(files.getByRole('status')).toHaveText('Selecione pelo menos um arquivo.');
  await files.getByRole('checkbox', { name: 'Capa.webp' }).check();
  await files.getByRole('button', { name: 'Excluir selecionados' }).press('Enter');
  await expect(files.getByRole('checkbox', { name: 'Capa.webp' })).toBeHidden();
  await expect(files.getByRole('status')).toContainText('Capa.webp');
  const config = card('configuracao');
  await config.getByRole('checkbox', { name: 'Conectar conta fictícia' }).check();
  await config.getByRole('button', { name: 'Continuar configuração' }).press('Enter');
  await expect(config.getByRole('status')).toHaveText('1 de 3 etapas sinalizadas.');
  await config.getByRole('button', { name: 'Ocultar configuração' }).press('Enter');
  await expect(config.getByRole('checkbox', { name: 'Conectar conta fictícia' })).toBeHidden();
  await config.getByRole('button', { name: 'Exibir configuração' }).press('Enter');
  await expect(config.getByRole('checkbox', { name: 'Conectar conta fictícia' })).toBeChecked();
}

async function checkInvoices(page, family) {
  const reset = await page.evaluate(() => {
    try {
      const key = 'nexus-ui-invoices-v1';
      if (!sessionStorage.getItem(key)) return false;
      sessionStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  });
  if (reset) await page.reload();
  const status = name => page.locator('[data-invoice-feedback="' + name + '"]');
  if (family === invoiceListPage) {
    await page.getByLabel('Estado das faturas').selectOption('Vencida');
    await expect(page.getByRole('rowheader', { name: 'NX-1039' })).toBeVisible();
    await expect(page.getByRole('rowheader', { name: 'NX-1042' })).toBeHidden();
    await page.getByLabel('Estado das faturas').selectOption('Todas');
    await page.getByLabel('Cliente das faturas').selectOption('Aurora');
    await page.getByLabel('Buscar faturas').fill('1042');
    await expect(page.locator('[data-record-message]')).toHaveText('Exibindo 1–1 de 1.');
    const menu = page.getByText('Ações de NX-1042', { exact: true });
    await menu.press('Enter');
    await expect(page.getByRole('link', { name: 'Abrir prévia', exact: true })).toHaveAttribute('href', isStandalone(page)
      ? /^\.\/(nexus-)?previa-da-fatura\.html\?fatura=NX-1042$/ : '/catalogo/paginas/faturas/visualizar?fatura=NX-1042');
    const download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Baixar resumo' }).press('Enter');
    const file = await download;
    const summary = JSON.parse(await readFile(await file.path(), 'utf8'));
    assert.equal(summary.id, 'NX-1042');
    assert.equal(summary.value, 50000);
    return;
  }

  if (family === invoicePreviewPage) {
    await expect(page.locator('[data-invoice-balance]')).toContainText('500,00');
    const amount = page.getByLabel('Valor do pagamento fictício');
    const pay = page.getByRole('button', { name: 'Registrar pagamento fictício' });
    await amount.fill('150');
    await pay.press('Enter');
    await expect(status('payment')).toContainText('Pagamento fictício registrado.');
    await expect(page.locator('[data-invoice-balance]')).toContainText('350,00');
    await expect(page.locator('[data-invoice-events]')).toContainText('150,00');
    await page.getByRole('button', { name: 'Pagamento online simulado' }).press('Enter');
    await expect(page.getByRole('button', { name: 'Pagamento online simulado' })).toHaveAttribute('aria-pressed', 'true');
    await page.getByLabel('Sete dias depois').check();
    await expect(status('reminders')).toContainText('Preferências fictícias de lembrete atualizadas.');
    await page.getByRole('button', { name: 'Copiar link da fatura' }).press('Enter');
    await expect(status('sharing')).toHaveText(/Link (da fatura copiado|selecionado para cópia manual)/);
    return;
  }

  await page.getByLabel('Cliente da fatura').selectOption('Horizonte');
  await expect(page.locator('[data-invoice-client-email]')).toHaveText('contato@horizonte.example.invalid');
  const rows = page.locator('[data-invoice-line]');
  await expect(rows).toHaveCount(2);
  await rows.first().getByRole('button', { name: 'Mover para baixo' }).press('Enter');
  await expect(page.getByLabel('Descrição do item 1')).toHaveValue('Oficina de projeto');
  await rows.first().getByRole('button', { name: 'Duplicar item' }).press('Enter');
  await expect(rows).toHaveCount(3);
  await expect(page.getByLabel('Descrição do item 2')).toBeFocused();
  await rows.nth(1).getByRole('button', { name: 'Remover item' }).press('Enter');
  await page.getByLabel('Tipo de desconto').selectOption('Percentual');
  await page.getByLabel('Valor do desconto').fill('10');
  await page.getByLabel('Tratamento tributário').selectOption('Alíquota padrão');
  await page.getByLabel('Moeda da fatura').selectOption('NOK');
  await expect(page.locator('[data-invoice-discount]')).toContainText('50,00');
  await expect(page.locator('[data-invoice-tax]')).toContainText('90,00');
  await expect(page.locator('[data-invoice-total]')).toContainText('540,00');
  await page.getByRole('button', { name: 'Inserir agradecimento' }).press('Enter');
  await expect(page.getByLabel('Notas da fatura')).toHaveValue('Agradecemos a parceria.');
  await page.getByRole('button', { name: 'Salvar fatura', exact: true }).press('Enter');
  await expect(status('edit')).toContainText('Fatura salva nesta demonstração.');
  await page.getByRole('button', { name: 'Duplicar fatura fictícia' }).press('Enter');
  await expect(page.getByLabel('Número da fatura')).toHaveValue('NX-1042-CÓPIA-1');
  const deleteInvoice = page.getByRole('button', { name: 'Excluir fatura fictícia' });
  await deleteInvoice.press('Enter');
  await page.getByRole('button', { name: 'Cancelar', exact: true }).press('Enter');
  await expect(deleteInvoice).toBeFocused();
  await deleteInvoice.press('Enter');
  await page.getByRole('button', { name: 'Confirmar exclusão' }).press('Enter');
  await expect(status('edit')).toBeFocused();
  await expect(status('edit')).toContainText('Fatura fictícia excluída.');
}

async function checkHelpPricing(page, family) {
  const status = name => page.locator('[data-help-status="' + name + '"]');
  if (family === restrictedPage) {
    const need = page.getByLabel('Necessidade de acesso');
    const request = page.getByRole('button', { name: 'Solicitar permissão fictícia' });
    await request.press('Enter');
    await expect(need).toBeFocused();
    await expect(status('access')).toHaveText('Selecione o motivo da solicitação.');
    await page.getByLabel('Permissão solicitada').selectOption('Comentar');
    await need.selectOption('Colaboração de projeto');
    await request.press('Enter');
    await expect(status('access')).toHaveText('Pedido fictício registrado para comentar o relatório. Motivo: Colaboração de projeto.');
    await expect(page.getByRole('link', { name: 'Abrir perguntas frequentes' })).toHaveAttribute('href', isStandalone(page)
      ? /^\.\/(nexus-)?perguntas-frequentes\.html$/ : '/catalogo/paginas/area-pessoal/perguntas-frequentes');
    return;
  }

  if (family === faqPage) {
    const search = page.getByLabel('Buscar perguntas');
    await search.fill('autenticacao');
    await expect(status('search')).toHaveText('2 perguntas encontradas.');
    await search.clear();
    await page.getByLabel('Assunto das perguntas').selectOption('Calendário');
    await search.fill('compromisso');
    await expect(status('search')).toHaveText('2 perguntas encontradas.');
    const plan = page.locator('#ajuda-planos');
    await expect(plan).toBeHidden();
    await page.getByRole('link', { name: 'Onde comparo planos e vagas?' }).press('Enter');
    await expect(plan).toHaveAttribute('open', '');
    await expect(plan.locator('summary')).toBeFocused();
    await plan.getByRole('button', { name: 'Útil', exact: true }).press('Enter');
    await expect(plan.locator('[data-help-status]')).toHaveText('Resposta marcada como útil.');
    await plan.getByRole('button', { name: 'Não útil', exact: true }).press('Enter');
    await expect(plan.getByRole('button', { name: 'Útil', exact: true })).toHaveAttribute('aria-pressed', 'false');
    await expect(plan.locator('[data-help-status]')).toHaveText('Resposta marcada como não útil.');
    await plan.locator('summary').press('Enter');
    await expect(plan).not.toHaveAttribute('open', '');
    await expect.poll(() => page.locator('video').evaluate(video => video.readyState)).toBeGreaterThan(0);
    await page.getByRole('button', { name: 'Entrada da equipe' }).press('Enter');
    await expect(page.locator('[data-video-status]')).toHaveText('Trecho selecionado em 0:04.');
    return;
  }

  const size = page.getByLabel('Quantidade de pessoas');
  await size.fill('5');
  await expect(page.getByRole('button', { name: 'Selecionar Individual' })).toBeDisabled();
  await page.getByLabel('Moeda dos preços').selectOption('USD');
  await page.getByLabel('Período de cobrança').selectOption('Anual');
  await page.getByLabel(/Suporte prioritário/).check();
  const studio = page.locator('[data-price-plan="estudio"]');
  await expect(studio.locator('[data-price-total]')).toContainText('1.704,00');
  await expect(page.locator('[data-savings-plan="estudio"] [data-savings-delta]')).toContainText('384,00');
  await page.getByLabel('Exibir características').selectOption('Somente diferenças');
  await expect(page.getByRole('rowheader', { name: 'Agenda e projetos' })).toBeHidden();
  const selectStudio = page.getByRole('button', { name: 'Selecionar Estúdio' });
  await selectStudio.press('Enter');
  const trial = page.getByRole('button', { name: 'Iniciar teste fictício' });
  await trial.press('Enter');
  await expect(status('trial')).toHaveText('Teste fictício de 14 dias iniciado para Estúdio.');
  await size.fill('24');
  await expect(selectStudio).toBeDisabled();
  await trial.press('Enter');
  await expect(status('trial')).toHaveText('Selecione um plano compatível para simular o teste.');
  await page.getByRole('button', { name: 'Selecionar Agência' }).press('Enter');
  await expect(page.locator('[data-price-selected]')).toContainText('Plano selecionado: Agência.');
}

async function checkServiceStates(page, family) {
  const status = name => page.locator('[data-service-status="' + name + '"]');
  if (family === missingPage) {
    const query = page.getByLabel('Buscar atalhos de recuperação');
    await query.fill('calendario');
    await expect(status('search')).toHaveText('1 atalho encontrado.');
    await expect(page.getByRole('link', { name: 'Abrir Agenda', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Abrir Painel', exact: true })).toBeHidden();
    await query.fill('sem resultado');
    await page.getByRole('button', { name: 'Buscar atalhos', exact: true }).press('Enter');
    await expect(status('search')).toHaveText(/Nenhum atalho encontrado/);
    await query.clear();
    await expect(status('search')).toHaveText('6 atalhos encontrados.');
    await expect(page.getByRole('link', { name: 'Abrir Central de ajuda' })).toHaveAttribute('href', isStandalone(page)
      ? /^\.\/(nexus-)?manutencao\.html#apoio-manutencao$/ : '/catalogo/paginas/area-pessoal/manutencao#apoio-manutencao');
    return;
  }

  if (family === maintenancePage) {
    const progress = page.getByRole('progressbar', { name: 'Progresso da janela de manutenção' });
    await expect(progress).toHaveAttribute('value', '1');
    const next = page.getByRole('button', { name: 'Simular próxima etapa' });
    await next.press('Enter');
    await expect(progress).toHaveAttribute('value', '2');
    await expect(page.locator('[data-service-updates]').getByRole('listitem').first()).toContainText('Atualização aplicada');
    await next.press('Enter');
    await next.press('Enter');
    await expect(progress).toHaveAttribute('value', '4');
    await expect(next).toHaveAttribute('aria-disabled', 'true');
    await expect(page.locator('[data-service-availability]').filter({ hasText: 'Disponível' })).toHaveCount(3);
    const email = page.getByLabel('E-mail fictício para manutenção');
    await email.fill('teste@example.invalid');
    await page.getByRole('button', { name: 'Simular pedido de aviso' }).press('Enter');
    await expect(status('maintenance')).toHaveText('Pedido fictício de aviso registrado nesta página.');
    await expect(email).toHaveValue('');
    return;
  }

  await page.getByLabel('E-mail fictício para a lista de espera').fill('teste@example.invalid');
  await page.getByRole('button', { name: 'Entrar na lista de espera fictícia' }).press('Enter');
  await expect(status('waitlist')).toContainText('Entrada fictícia na lista de espera');
  await page.getByRole('button', { name: 'Aprovar prévia', exact: true }).press('Enter');
  await expect(status('approval')).toHaveText('Decisão desta demonstração: Aprovada.');
  const planning = page.getByRole('button', { name: 'Votar em Planejamento' });
  const billing = page.getByRole('button', { name: 'Votar em Faturamento' });
  await planning.press('Enter');
  await expect(planning.locator('..')).toContainText('6 votos');
  await billing.press('Enter');
  await expect(planning).toHaveAttribute('aria-pressed', 'false');
  await expect(billing.locator('..')).toContainText('4 votos');
  await page.getByLabel('Seu comentário de teste').fill('<b>Aprovado</b>');
  await page.getByRole('button', { name: 'Adicionar comentário fictício' }).press('Enter');
  await expect(page.locator('[data-service-comments]').getByText('<b>Aprovado</b>', { exact: true })).toBeVisible();
  await expect(page.locator('[data-service-comments] b')).toHaveCount(0);
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Baixar lista de materiais finais' }).press('Enter');
  const file = await download;
  assert.equal(file.suggestedFilename(), 'materiais-finais.csv');
  assert.match(await readFile(await file.path(), 'utf8'), /Checklist de entrega;CSV/);
  await page.getByLabel('Tamanho da equipe').selectOption('2 a 5 pessoas');
  const access = page.getByRole('button', { name: 'Solicitar acesso fictício' });
  await access.press('Enter');
  await expect(status('access')).toHaveText('Selecione pelo menos um interesse.');
  await page.getByLabel('Planejamento', { exact: true }).check();
  await access.press('Enter');
  await expect(status('access')).toHaveText('Pedido fictício registrado para 2 a 5 pessoas · Planejamento.');
}

async function checkArticles(page, family) {
  const status = name => page.locator('[data-blog-status="' + name + '"]');
  if (family === articleListPage) {
    await page.getByRole('button', { name: 'Web', exact: true }).press('Enter');
    await expect(status('topics')).toHaveText('1 publicação.');
    await expect(page.getByRole('heading', { name: 'O redesenho do portal Horizonte' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Bastidores da produção Aurora' })).toBeHidden();
    const save = page.getByRole('button', { name: 'Salvar para depois: O redesenho do portal Horizonte' });
    await save.press('Enter');
    await expect(save).toHaveAttribute('aria-pressed', 'true');
    await save.press('Enter');
    await expect(save).toHaveAttribute('aria-pressed', 'false');
    const articleLink = page.getByRole('link', { name: 'Ler artigo: O redesenho do portal Horizonte' });
    await expect(articleLink).toHaveAttribute('href', isStandalone(page)
      ? /^\.\/(nexus-)?pagina-de-artigo\.html\?artigo=portal-horizonte$/ : '/catalogo/paginas/area-pessoal/artigo?artigo=portal-horizonte');
    await page.getByRole('button', { name: 'Solicitar próxima edição fictícia' }).press('Enter');
    await expect(status('edition')).toHaveText('Interesse registrado nesta demonstração.');
    return;
  }
  if (family === articlePage) {
    await page.getByRole('link', { name: 'Materiais', exact: true }).press('Enter');
    await expect(page.getByRole('heading', { name: 'Materiais', exact: true })).toBeFocused();
    const like = page.getByRole('button', { name: 'Curtir artigo' });
    await like.press('Enter');
    await expect(like).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'Copiar link do artigo' }).press('Enter');
    await expect(status('article')).toHaveText(/Link (do artigo copiado|selecionado para cópia manual)/);
    await page.getByLabel('Seu comentário de teste').fill('<b>Revisão do texto</b>');
    await page.getByRole('button', { name: 'Publicar comentário fictício' }).press('Enter');
    await expect(page.locator('[data-blog-comments] li').last()).toHaveText('Você<b>Revisão do texto</b>');
    await expect(page.locator('[data-blog-comments] b')).toHaveCount(0);
    return;
  }
  const title = page.getByLabel('Título do artigo');
  const publish = page.getByRole('button', { name: 'Publicar artigo fictício' });
  await publish.press('Enter');
  await expect(title).toBeFocused();
  await title.fill('Produção em Brasília');
  await page.getByLabel('Categoria do artigo').selectOption('Produção');
  await page.getByLabel('Corpo da publicação').fill('Como o estúdio organizou sua próxima captação.');
  await expect(page.getByLabel('Identificador da URL')).toHaveValue('producao-em-brasilia');
  const tinyPng = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+YgnsAAAAASUVORK5CYII=', 'base64');
  await page.getByLabel('Capa local do artigo').setInputFiles({ name: 'amostra.png', mimeType: 'image/png', buffer: tinyPng });
  await expect(page.locator('[data-blog-cover]')).toBeVisible();
  await expect(page.locator('[data-blog-readiness]')).toHaveText('1 item pendente.');
  await page.getByLabel('Texto alternativo da capa').fill('Amostra de cor do projeto');
  await page.getByRole('button', { name: 'Sugerir Produção' }).press('Enter');
  await page.getByLabel('Projeto associado').selectOption('Estúdio Maré');
  await page.getByRole('button', { name: 'Salvar rascunho' }).press('Enter');
  await title.fill('Outro artigo');
  await page.getByRole('button', { name: 'Restaurar rascunho' }).press('Enter');
  await expect(title).toHaveValue('Produção em Brasília');
  await expect(page.locator('[data-blog-search-title]')).toHaveText('Produção em Brasília');
  await page.getByLabel('Data e hora do agendamento').fill('2040-01-01T09:00');
  await page.getByRole('button', { name: 'Agendar artigo fictício' }).press('Enter');
  await expect(status('publish')).toHaveText('Artigo agendado nesta demonstração.');
  await publish.press('Enter');
  await expect(status('publish')).toHaveText('Artigo publicado nesta demonstração.');
}

async function checkPersonalWorkflows(page, family) {
  if (family === ownConnectionsPage) {
    const summary = page.locator('[data-community-summary]');
    await expect(summary).toContainText('2 reconexões pendentes');
    await page.getByRole('button', { name: 'Reconectar integrações pendentes' }).press('Enter');
    await expect(summary).toContainText('0 reconexões pendentes');
    const options = page.getByText('Opções de Arquivos Horizonte', { exact: true });
    await options.press('Enter');
    await page.getByRole('group', { name: 'Conteúdo de Arquivos Horizonte' }).getByLabel('Atividade').uncheck();
    await page.getByRole('button', { name: 'Salvar sincronização de Arquivos Horizonte' }).press('Enter');
    await expect(options).toBeFocused();
    await options.press('Enter');
    await page.getByRole('button', { name: 'Sincronizar Arquivos Horizonte', exact: true }).press('Enter');
    await expect(page.locator('[data-community-history]').getByRole('listitem').first()).toHaveText('Arquivos Horizonte sincronizado: Novidades.');
    await page.getByLabel('Buscar integrações').fill('estuario');
    await page.getByLabel('Categoria de integrações').selectOption('CRM');
    await expect(page.locator('[data-community-status="results"]')).toHaveText('1 resultado.');
    await page.getByRole('button', { name: 'Conectar Clientes Estuário' }).press('Enter');
    await expect(summary).toContainText('5 aplicativos conectados');
    const revoke = page.getByRole('button', { name: 'Revogar acesso de Leitor Aurora' });
    await revoke.press('Enter');
    await page.keyboard.press('Escape');
    await expect(revoke).toBeFocused();
    await revoke.evaluate(button => {
      const dialog = button.ownerDocument.getElementById('community-confirm-title').closest('dialog');
      button.click();
      dialog.querySelector('[value="cancel"]').click();
      button.click();
    });
    await page.getByRole('button', { name: 'Confirmar ação' }).press('Enter');
    await expect(revoke).toBeHidden();
    await expect(page.locator('[data-community-status="third-party"]')).toBeFocused();
    return;
  }

  const wizard = page.locator('[data-nexus-wizard]');
  const next = wizard.getByRole('button', { name: 'Avançar' });
  const done = wizard.getByRole('button', { name: 'Concluir' });
  if (family === guidedProfilePage) {
    const tinyPng = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+YgnsAAAAASUVORK5CYII=', 'base64');
    await wizard.getByLabel('Foto do perfil').setInputFiles({ name: 'amostra.png', mimeType: 'image/png', buffer: tinyPng });
    await expect(page.locator('[data-guided-preview-photo]')).toBeVisible();
    await next.press('Enter');
    await wizard.getByLabel('Nome público').fill('Lia do estúdio');
    await expect(page.locator('[data-guided-text="profileName"]')).toHaveText('Lia do estúdio');
    await next.press('Enter');
    await wizard.getByLabel('Competência em destaque').fill('Prototipação');
    await wizard.getByRole('button', { name: 'Voltar' }).press('Enter');
    await expect(wizard.getByLabel('Nome público')).toHaveValue('Lia do estúdio');
    await next.press('Enter');
    await expect(wizard.getByLabel('Competência em destaque')).toHaveValue('Prototipação');
    await next.press('Enter');
    await wizard.getByLabel('Trabalho em destaque').fill('Projeto Estuário');
    await next.press('Enter');
    await wizard.getByLabel('Disponibilidade do perfil').selectOption('Com agenda limitada');
    await next.press('Enter');
    await expect(wizard.locator('[data-wizard-value="availability"]')).toHaveText('Com agenda limitada');
    await done.press('Enter');
    await expect(page.locator('[data-personal-flow-status="profile"]')).toHaveText('Perfil salvo nesta demonstração.');
    return;
  }
  await next.press('Enter');
  const current = wizard.getByLabel('Senha atual de teste');
  await current.fill('incorreta');
  await wizard.getByRole('button', { name: 'Gerar senha de exemplo' }).press('Enter');
  await expect(wizard.getByLabel('Nova senha de teste', { exact: true })).toHaveValue('Exemplo-Nexus-2026');
  await next.press('Enter');
  await expect(current).toBeFocused();
  await current.fill('demo-atual');
  await wizard.getByRole('button', { name: 'Exibir senhas de teste' }).press('Enter');
  await expect(current).toHaveAttribute('type', 'text');
  await next.press('Enter');
  const repeat = wizard.getByLabel('Confirmar nova senha de teste');
  await repeat.fill('diferente');
  await done.press('Enter');
  await expect(repeat).toBeFocused();
  await repeat.fill('Exemplo-Nexus-2026');
  await wizard.getByLabel('Encerrar outras sessões na demonstração').check();
  await done.press('Enter');
  await expect(page.locator('[data-personal-flow-status="password"]')).toHaveText(/Encerramento de outras sessões simulado/);
  await expect(wizard.getByLabel('E-mail fictício da conta')).toBeVisible();
  await expect(wizard.locator('#guided-password-next')).toHaveValue('');
}

async function checkPersonalSettings(page, family) {
  const status = name => page.locator('[data-user-status="' + name + '"]');
  if (family === ownSecurityPage) {
    const current = page.getByLabel('Senha atual de teste');
    await current.fill('demo-atual');
    await page.getByLabel('Nova senha de teste').fill('demo-nova-123');
    const repeat = page.getByLabel('Repetir senha de teste');
    await repeat.fill('demo-outra-123');
    await page.getByRole('button', { name: 'Exibir senhas de teste' }).press('Enter');
    await expect(current).toHaveAttribute('type', 'text');
    const update = page.getByRole('button', { name: 'Atualizar senha fictícia' });
    await update.press('Enter');
    await expect(repeat).toBeFocused();
    await repeat.fill('demo-nova-123');
    await update.press('Enter');
    await expect(status('password')).toHaveText('Alteração fictícia de senha concluída.');
    await expect(current).toHaveValue('');
    await page.getByRole('button', { name: 'Usar segundo fator' }).press('Enter');
    await expect(page.locator('[data-personal-risk]')).toHaveText('Nenhum item de atenção na demonstração.');
    await page.getByRole('button', { name: 'Adicionar chave fictícia' }).press('Enter');
    await page.getByText('Opções de Chave de exemplo 2', { exact: true }).press('Enter');
    await page.getByRole('button', { name: 'Remover Chave de exemplo 2' }).press('Enter');
    await page.getByRole('button', { name: 'Confirmar ação' }).press('Enter');
    await expect(status('keys')).toBeFocused();
    await page.getByRole('button', { name: 'Sinalizar Navegador do coworking' }).press('Enter');
    await expect(page.locator('[data-personal-risk]')).toHaveText(/1 sessão sinalizada/);
    const closeOthers = page.getByRole('button', { name: 'Encerrar outras sessões' });
    await closeOthers.press('Enter');
    await page.getByRole('button', { name: 'Cancelar', exact: true }).press('Enter');
    await expect(closeOthers).toBeFocused();
    await closeOthers.press('Enter');
    await page.getByRole('button', { name: 'Confirmar ação' }).press('Enter');
    await expect(status('sessions')).toHaveText(/A sessão atual foi mantida/);
    return;
  }
  if (family === ownBillingPage) {
    await page.getByRole('button', { name: 'Alternar para anual' }).press('Enter');
    await expect(page.getByLabel('Ciclo de cobrança')).toHaveValue('Anual');
    await expect(page.getByRole('button', { name: 'Selecionar Individual' })).toBeDisabled();
    await page.getByRole('button', { name: 'Reduzir vagas' }).press('Enter');
    await expect(page.locator('[data-billing-seats]')).toContainText('3 de 4 vagas');
    await page.getByLabel('Filtro de faturas').selectOption('Pagas');
    await expect(page.getByRole('rowheader', { name: 'NX-302' })).toBeHidden();
    await page.getByLabel('Filtro de faturas').selectOption('Não pagas');
    await page.getByRole('button', { name: 'Simular pagamento de NX-302' }).press('Enter');
    await page.getByRole('button', { name: 'Confirmar ação' }).press('Enter');
    await expect(page.locator('[data-billing-budget]')).toHaveText('Total acima do orçamento.');
    const download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Baixar faturas em CSV' }).press('Enter');
    const file = await download;
    assert.match(await readFile(await file.path(), 'utf8'), /NX-302;119,00;Paga/);
    await page.getByRole('button', { name: 'Cancelar assinatura fictícia' }).press('Enter');
    await page.getByRole('button', { name: 'Confirmar ação' }).press('Enter');
    await expect(page.locator('[data-billing-cycle]')).toContainText('assinatura cancelada');
    return;
  }
  const preview = page.locator('[data-focus-preview]');
  await page.getByLabel('Perfil de eventos').selectOption('Menções e mensagens');
  await expect(preview).toContainText('Bia mencionou você');
  await expect(preview).not.toContainText('Prazo de aprovação');
  await page.getByRole('button', { name: 'Enviar notificação de teste' }).press('Enter');
  await expect(status('test')).toHaveText(/Aplicativo, E-mail/);
  await page.getByLabel('Conversa ou projeto').selectOption('Chat de produto');
  await page.getByLabel('Duração do silêncio').selectOption('Uma semana');
  await page.getByRole('button', { name: 'Silenciar item' }).press('Enter');
  await expect(preview).toHaveText('Nenhuma notificação para as regras atuais.');
  await page.getByLabel('Buscar itens silenciados').fill('chat');
  await page.getByRole('button', { name: 'Remover silêncio de Chat de produto' }).press('Enter');
  await expect(preview).toContainText('Bia mencionou você');
  await page.getByRole('button', { name: 'Salvar preferências de notificação' }).press('Enter');
  await page.getByLabel('Pausar notificações').selectOption('Uma hora');
  await expect(preview).toHaveText('Nenhuma notificação para as regras atuais.');
  await page.getByRole('button', { name: 'Descartar preferências' }).press('Enter');
  await expect(page.getByLabel('Pausar notificações')).toHaveValue('Sem pausa');
  await expect(page.getByLabel('Perfil de eventos')).toHaveValue('Menções e mensagens');
  await expect(status('save')).toHaveText('Últimas preferências salvas restauradas.');
  await page.getByRole('button', { name: 'Reproduzir amostra' }).press('Enter');
  await expect(status('sound')).toHaveText('A configuração atual está sem som.');
}

async function checkPersonalProfile(page, family) {
  const results = page.locator('[data-personal-status="results"]');
  if (family === personalProjectsPage) {
    const client = page.getByLabel('Cliente do projeto');
    await client.selectOption('Horizonte');
    await expect(results).toHaveText('2 resultados.');
    await page.getByLabel('Estado do projeto').selectOption('Em revisão');
    await expect(results).toHaveText('1 resultado.');
    await expect(page.getByRole('heading', { name: 'Portal Horizonte' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Laboratório Horizonte' })).toBeHidden();
    await page.getByLabel('Estado do projeto').selectOption('Todos');
    await client.selectOption('Todos');
    await page.getByLabel('Ordenar projetos').selectOption('Nome do projeto');
    await expect(page.locator('[data-personal-card]').first()).toHaveAttribute('data-name', 'Caderno Estuário');
    return;
  }
  if (family === personalContactsPage) {
    await page.getByLabel('Buscar conexões').fill('entre');
    await expect(results).toHaveText('1 resultado.');
    await expect(page.getByRole('heading', { name: 'Bia Torres' })).toBeVisible();
    await page.getByLabel('Grupo de conexões').selectOption('Clientes');
    await expect(results).toHaveText('Nenhum resultado para esses filtros.');
    await page.getByLabel('Buscar conexões').clear();
    await page.getByLabel('Ordenar conexões').selectOption('Conectados recentemente');
    await expect(page.locator('[data-personal-card]:visible').first()).toHaveAttribute('data-name', 'Davi Alves');
    const follow = page.getByRole('button', { name: 'Seguir Davi Alves' });
    await follow.press('Enter');
    await expect(follow).toHaveAttribute('aria-pressed', 'true');
    const suggestion = page.getByRole('button', { name: 'Conectar Lu Cardoso' });
    await suggestion.press('Enter');
    await expect(suggestion).toHaveAttribute('aria-pressed', 'true');
    return;
  }
  const name = page.getByLabel('Nome público');
  await name.fill('Lia do estúdio');
  await expect(page.locator('[data-personal-name]')).toHaveText('Lia do estúdio');
  const tinyPng = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+YgnsAAAAASUVORK5CYII=', 'base64');
  await page.getByLabel('Foto de perfil').setInputFiles({ name: 'amostra.png', mimeType: 'image/png', buffer: tinyPng });
  await expect(page.locator('[data-personal-preview-photo]')).toBeVisible();
  await page.getByLabel('Telefone', { exact: true }).fill('+55 11 0000-0000');
  await expect(page.locator('[data-personal-preview-phone]')).toBeHidden();
  await page.getByLabel('Mostrar telefone').check();
  await expect(page.locator('[data-personal-preview-phone]')).toHaveText('+55 11 0000-0000');
  await page.getByLabel('Nova competência').fill('Prototipação');
  await page.getByRole('button', { name: 'Adicionar competência' }).press('Enter');
  await page.getByLabel('Marcar Prototipação como principal').check();
  await expect(page.locator('[data-personal-progress-text]')).toContainText('2 competências principais');
  await page.getByRole('button', { name: 'Salvar minha conta' }).press('Enter');
  await expect(page.locator('[data-personal-status="form"]')).toHaveText('Conta salva nesta demonstração.');
  await name.fill('Alteração descartada');
  await page.getByRole('button', { name: 'Remover Prototipação' }).press('Enter');
  await page.getByRole('button', { name: 'Descartar alterações' }).press('Enter');
  await expect(name).toHaveValue('Lia do estúdio');
  await expect(page.getByLabel('Marcar Prototipação como principal')).toBeChecked();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Exportar dados fictícios' }).press('Enter');
  const file = await download;
  assert.equal(file.suggestedFilename(), 'minha-conta-ficticia.json');
  const data = JSON.parse(await readFile(await file.path(), 'utf8'));
  assert.equal(data.publicName, 'Lia do estúdio');
  assert.ok(data.competencias.some(item => item.name === 'Prototipação' && item.primary));
  const remove = page.getByRole('button', { name: 'Excluir conta de demonstração' });
  await remove.press('Enter');
  await page.getByRole('button', { name: 'Cancelar', exact: true }).press('Enter');
  await expect(remove).toBeFocused();
  await remove.press('Enter');
  await page.getByRole('button', { name: 'Confirmar exclusão' }).press('Enter');
  await expect(name).toBeDisabled();
  await expect(page.locator('[data-personal-status="delete"]')).toBeFocused();
}

async function checkCommunity(page, family) {
  if (family === connectionsPage) {
    await page.getByLabel('Buscar aplicativos').fill('rede');
    await page.getByLabel('Categoria de aplicativos').selectOption('Social');
    const connect = page.getByRole('button', { name: 'Conectar Rede Farol' });
    await connect.press('Enter');
    await expect(page.locator('[data-community-summary]')).toContainText('5 aplicativos conectados');
    const options = page.getByText('Opções de Rede Farol', { exact: true });
    await options.press('Enter');
    await page.getByRole('button', { name: 'Pausar Rede Farol' }).press('Enter');
    await expect(options).toBeFocused();
    await expect(page.locator('[data-integration="social"] [data-integration-state]')).toHaveText('Pausado');
    await options.press('Enter');
    const disconnect = page.getByRole('button', { name: 'Desconectar Rede Farol' });
    await disconnect.press('Enter');
    await page.getByRole('button', { name: 'Cancelar', exact: true }).press('Enter');
    await expect(disconnect).toBeFocused();
    await disconnect.press('Enter');
    await page.getByRole('button', { name: 'Confirmar ação' }).press('Enter');
    await expect(page.locator('[data-community-summary]')).toContainText('4 aplicativos conectados');
    await expect(connect).toHaveAttribute('aria-disabled', 'false');
    const create = page.getByRole('button', { name: 'Criar chave de exemplo' });
    await create.press('Enter');
    await expect(page.locator('[data-demo-key]')).toHaveText('EXEMPLO-01');
    await page.getByRole('button', { name: 'Revogar chave de exemplo' }).press('Enter');
    await page.getByRole('button', { name: 'Confirmar ação' }).press('Enter');
    await expect(create).toBeFocused();
    await expect(page.locator('[data-demo-key]')).toBeHidden();
    await page.getByRole('button', { name: 'Salvar integrações' }).press('Enter');
    await expect(page.locator('[data-community-status="save"]')).toHaveText('Integrações salvas nesta demonstração.');
    return;
  }

  const follow = page.getByRole('button', { name: 'Seguir Lia Nunes' });
  await follow.press('Enter');
  await expect(follow).toHaveAttribute('aria-pressed', 'true');
  await follow.press('Enter');
  await expect(follow).toHaveAttribute('aria-pressed', 'false');
  if (family === profilePage) {
    await page.getByRole('button', { name: 'Copiar e-mail fictício' }).press('Enter');
    await expect(page.locator('[data-community-status="copy"]')).toHaveText(/Texto (copiado|selecionado)/);
    const copyField = page.getByRole('textbox', { name: 'Texto para copiar' });
    if (await copyField.isVisible()) await expect(copyField).toHaveValue('lia@example.invalid');
    const activitySelect = page.getByLabel('Tipo de atividade do perfil');
    await activitySelect.selectOption({ label: 'Comentários' });
    const activity = page.locator('[data-dashboard-views]').filter({ has: activitySelect });
    const visiblePanel = activity.locator('[data-dashboard-panel]:visible');
    await expect(visiblePanel).toContainText('Comentou a revisão do projeto Horizonte.');
    await expect(visiblePanel).not.toContainText('Aprovou o mapa de navegação do projeto Aurora.');
    await page.getByLabel('Trabalho do portfólio').selectOption({ label: 'Horizonte' });
    await expect(page.getByText('Mapa de jornada de atendimento', { exact: true })).toBeVisible();
  } else {
    const directory = page.locator('[data-community-directory]');
    await page.getByLabel('Buscar equipes').fill('estuario');
    await page.getByLabel('Categoria de equipes').selectOption('Equipes internas');
    await expect(directory.locator('[data-community-status="results"]')).toHaveText('1 resultado.');
    await directory.getByRole('button', { name: 'Participar de Operações Estuário' }).press('Enter');
    await expect(page.getByRole('button', { name: 'Sair de Operações Estuário' })).toHaveCount(2);
    await page.locator('[data-community-status="suggestions"]').locator('..')
      .getByRole('button', { name: 'Sair de Operações Estuário' }).press('Enter');
    await expect(directory.getByRole('button', { name: 'Participar de Operações Estuário' })).toBeVisible();
  }
}

async function checkUserSettings(page, family) {
  const confirm = page.getByRole('button', { name: 'Confirmar ação' });
  if (family === securityPage) {
    await page.getByLabel('Política de dois fatores').selectOption('Exigir');
    await page.getByLabel('Restringir à rede do estúdio').check();
    await expect(page.locator('[data-security-score]')).toHaveText('90 / 100');
    await page.getByLabel('Filtro de entradas').selectOption({ label: 'Falhas' });
    await expect(page.getByRole('rowheader', { name: '12/12 · 17:40' })).toBeVisible();
    await expect(page.getByRole('rowheader', { name: '13/12 · 09:15' })).toBeHidden();
    const end = page.getByRole('button', { name: 'Encerrar sessão de Notebook do estúdio' });
    await end.press('Enter');
    await page.keyboard.press('Escape');
    await expect(end).toBeFocused();
    await end.evaluate(button => {
      const dialog = button.ownerDocument.getElementById('nexus-user-confirm').closest('dialog');
      button.click();
      dialog.querySelector('[value="cancel"]').click();
      button.click();
    });
    await confirm.press('Enter');
    await expect(end).toBeHidden();
    await expect(page.locator('[data-user-status="sessions"]')).toBeFocused();
  } else if (family === billingPage) {
    await page.getByLabel('Ciclo de cobrança').selectOption('Anual');
    await expect(page.getByText('R$ 1.490', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Selecionar Essencial' }).press('Enter');
    await expect(page.getByRole('button', { name: 'Aumentar vagas' })).toBeDisabled();
    await page.getByRole('button', { name: 'Cancelar simulação' }).press('Enter');
    await expect(page.getByLabel('Ciclo de cobrança')).toHaveValue('Mensal');
    await page.getByRole('button', { name: 'Adicionar meio de teste' }).press('Enter');
    await page.getByRole('button', { name: 'Definir como principal' }).press('Enter');
    await expect(page.getByText('Principal: Carteira de teste')).toBeVisible();
    await page.getByLabel('Filtro de faturas').selectOption('Não pagas');
    await page.getByRole('button', { name: 'Simular pagamento de NX-222' }).press('Enter');
    await confirm.press('Enter');
    await expect(page.getByRole('rowheader', { name: 'NX-222' })).toBeHidden();
    await expect(page.locator('[data-billing-spend]')).toContainText('298,00');
    const download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Baixar faturas fictícias' }).press('Enter');
    const file = await download;
    assert.equal(file.suggestedFilename(), 'faturas-ficticias.csv');
    assert.match(await readFile(await file.path(), 'utf8'), /NX-222;149,00;Paga/);
  } else {
    await page.getByLabel('Perfil de notificações').selectOption('Focado');
    await expect(page.getByLabel('Avisos de Publicações')).toHaveValue('Desativado');
    await page.getByLabel('Avisos de Publicações').selectOption('Tudo');
    await expect(page.getByLabel('Perfil de notificações')).toHaveValue('Personalizado');
    await expect(page.getByText('Publicações · Tudo')).toBeVisible();
    await page.getByLabel('Pausar notificações').selectOption('Uma hora');
    await expect(page.getByText('Publicações · Em pausa')).toBeVisible();
    const device = page.getByRole('button', { name: 'Remover Celular de trabalho' });
    await device.press('Enter');
    await confirm.press('Enter');
    await expect(device).toBeHidden();
  }
  await page.getByRole('button', { name: /^Salvar (segurança|faturamento|notificações)$/ }).press('Enter');
  await expect(page.locator('[data-user-status="save"]')).toHaveText('Configuração salva nesta demonstração.');
  const returnLink = page.getByRole('link', { name: 'Voltar à lista de usuários' });
  await expect(returnLink).toHaveAttribute('href', isStandalone(page)
    ? /^\.\/(nexus-)?lista-de-usuarios\.html$/ : '/catalogo/paginas/usuarios/lista');
}

async function checkAccountExamples(page, family) {
  if (family === registrationPage) {
    await page.getByLabel('Nome do cliente').fill('Estúdio Aurora');
    await expect(page.locator('[data-client-avatar]')).toHaveText('EA');
    await page.getByLabel('Nova etiqueta').fill('Prioridade');
    await page.getByRole('button', { name: 'Adicionar etiqueta' }).press('Enter');
    await expect(page.getByRole('button', { name: 'Remover etiqueta Prioridade' })).toBeVisible();
    await page.getByLabel('Nome do contato').fill('Lia Nunes');
    await page.getByLabel('E-mail do contato').fill('lia@example.invalid');
    await page.getByLabel('Função do contato').fill('Coordenação');
    await page.getByRole('button', { name: 'Adicionar contato' }).press('Enter');
    await expect(page.locator('[data-client-contacts]')).toContainText('Principal');
    await page.getByRole('button', { name: 'Salvar rascunho' }).press('Enter');
    await page.getByLabel('Nome do cliente').fill('Outro nome');
    await page.getByRole('button', { name: 'Cancelar alterações' }).press('Enter');
    await expect(page.getByLabel('Nome do cliente')).toHaveValue('Estúdio Aurora');
    await expect(page.locator('[data-client-progress]')).toHaveAttribute('value', '40');
    await page.getByRole('button', { name: 'Salvar registro' }).press('Enter');
    await expect(page.locator('[data-client-feedback]')).toHaveText('Registro salvo nesta demonstração.');
    return;
  }
  if (family === membersPage) {
    const records = page.locator('[data-nexus-records]');
    await records.getByLabel('Membros por página').selectOption('8');
    await expect(records.getByRole('rowheader')).toHaveCount(8);
    await records.getByLabel('Densidade dos membros').selectOption('Compacta');
    await expect(records.getByRole('table')).toHaveClass(/nexus-record-compact/);
    await records.getByLabel('Equipe do membro').selectOption('Produto');
    await records.getByLabel('Estado do membro').selectOption('Convidados');
    await expect(records.getByRole('rowheader')).toHaveText('Bia Torres');
    await records.getByText('Ações de Bia Torres', { exact: true }).press('Enter');
    await records.getByRole('button', { name: 'Detalhes de Bia Torres' }).press('Enter');
    await expect(records.getByRole('dialog')).toContainText('Produto · Leitora');
    await page.keyboard.press('Escape');
    await expect(records.getByRole('button', { name: 'Detalhes de Bia Torres' })).toBeFocused();
    return;
  }
  await page.getByLabel('Nome do membro').fill('Mara Costa');
  await page.getByLabel('Papel da conta').selectOption('Editor');
  await expect(page.locator('[data-account-summary]')).toContainText('Editor');
  await page.getByRole('button', { name: 'Salvar conta', exact: true }).press('Enter');
  await expect(page.locator('[data-account-feedback]')).toHaveText('Conta salva nesta demonstração.');
  const returnLink = page.getByRole('link', { name: 'Voltar à lista de usuários' });
  if (isStandalone(page) && page.url().endsWith('/nexus-conta-do-usuario.html')) {
    await expect(returnLink).toHaveAttribute('href', './nexus-lista-de-usuarios.html');
  }
  const suspend = page.getByRole('button', { name: 'Suspender conta' });
  await suspend.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Confirmar ação administrativa' });
  await dialog.getByRole('button', { name: 'Cancelar' }).press('Enter');
  await expect(suspend).toBeFocused();
  await expect(page.locator('[data-account-summary]')).toContainText('Ativa');
  await suspend.press('Enter');
  await dialog.getByRole('button', { name: 'Confirmar ação' }).press('Enter');
  await expect(page.locator('[data-account-summary]')).toContainText('Suspensa');
  await expect(page.getByRole('button', { name: 'Reativar conta' })).toBeFocused();
  // Cancelar e reabrir no mesmo turno não pode duplicar a confirmação.
  await page.locator('[data-account-admin]').evaluate(admin => {
    const action = admin.querySelector('[data-account-action="suspend"]');
    action.click();
    admin.querySelector('[value="cancel"]').click();
    action.click();
    admin.querySelector('[value="confirm"]').click();
  });
  await expect(page.locator('[data-account-summary]')).toContainText('Ativa');
  await expect(suspend).toBeFocused();
}

async function checkPrototypePage(page, family) {
  if (family.id === 'tabelas') {
    await expect(page.getByRole('table', { name: 'Registros por unidade' }).getByRole('row')).toHaveCount(6);
    await expect(page.locator('.nexus-table-striped').first()).toBeVisible();
    await expect(page.locator('.nexus-table-bordered').first()).toBeVisible();
    await expect(page.locator('.nexus-table-compact').first()).toBeVisible();
  } else if (family.id === 'entradas') {
    const save = page.getByRole('button', { name: 'Salvar registro' });
    await save.press('Enter');
    await expect(page.getByLabel('Nome completo')).toBeFocused();
    await page.getByLabel('Nome completo').fill('Ana Lima');
    await page.getByLabel('E-mail', { exact: true }).fill('ana@example.com');
    await page.getByLabel('Volume').press('ArrowRight');
    await save.press('Enter');
    await expect(page.getByText('Registro salvo na demonstração.')).toBeVisible();
  } else {
    const chart = page.getByRole('group', { name: 'Tipo da linha' });
    await chart.getByRole('radio', { name: 'Reta' }).check();
    await expect(page.locator('.nexus-chart-straight')).toBeVisible();
    await expect(page.locator('.nexus-chart-default').first()).toBeHidden();
    await page.getByText('Ver dados do gráfico', { exact: true }).first().click();
    await expect(page.getByRole('table', { name: 'Receita, despesas e resultado' })).toBeVisible();
  }
}

async function checkVideo(page, offline = false) {
  const full = page.locator('[data-nexus-video]').first();
  const video = full.locator('video');
  const seek = full.getByRole('slider', { name: 'Posição do vídeo' });
  await expect(seek).toBeEnabled();
  await expect(video).toHaveAttribute('aria-label', 'Vinheta da central de atendimento');
  assert.ok(await video.evaluate(element => element.duration >= 15 && element.videoWidth === 480));
  if (offline) await expect(video).toHaveAttribute('src', /^data:video\/webm;base64,/);
  await full.getByRole('button', { name: 'Reproduzir' }).press('Enter');
  await expect(full.getByRole('button', { name: 'Pausar' })).toBeVisible();
  await expect.poll(() => video.evaluate(element => element.currentTime)).toBeGreaterThan(0);
  await full.getByRole('button', { name: 'Pausar' }).press('Enter');
  await expect(full.getByRole('button', { name: 'Reproduzir' })).toBeFocused();
  await seek.press('Home');
  await seek.press('ArrowRight');
  await expect.poll(() => video.evaluate(element => element.currentTime)).toBeCloseTo(0.1);
  await seek.evaluate(range => {
    range.value = '6';
    range.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await expect.poll(() => video.evaluate(element => element.currentTime)).toBeCloseTo(6);
  const mute = full.getByRole('button', { name: 'Silenciar' });
  await mute.press('Enter');
  await expect(mute).toHaveAttribute('aria-pressed', 'true');
  await full.getByRole('slider', { name: 'Volume' }).press('End');
  await full.getByRole('slider', { name: 'Volume' }).press('ArrowDown');
  await expect.poll(() => video.evaluate(element => element.volume)).toBeLessThan(1);
  await expect(mute).toHaveAttribute('aria-pressed', 'false');
  await full.getByText('Configurações', { exact: true }).press('Enter');
  await full.getByLabel('Velocidade').selectOption('1.5');
  assert.equal(await video.evaluate(element => element.playbackRate), 1.5);
  const floating = full.getByRole('button', { name: 'Janela flutuante', exact: true });
  await floating.press('Enter');
  await expect(full.locator('[data-video-shell]')).toHaveAttribute('data-floating', '');
  await expect(full.getByRole('button', { name: 'Fechar janela flutuante' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(floating).toBeFocused();

  const transcript = full.locator('.nexus-video-transcript > summary');
  await floating.press('Enter');
  await transcript.focus();
  await page.keyboard.press('Escape');
  await expect(full.locator('[data-video-shell]')).not.toHaveAttribute('data-floating', '');
  await expect(transcript).toBeFocused();
  await transcript.press('Enter');
  await expect(full.locator('.nexus-video-transcript')).toContainText('0:12 · Pronto para a próxima etapa');
  await transcript.press('Enter');

  if (!offline && await page.evaluate(() => document.fullscreenEnabled)) {
    await full.getByRole('button', { name: 'Tela inteira', exact: true }).press('Enter');
    await expect.poll(() => page.evaluate(() => Boolean(document.fullscreenElement))).toBe(true);
    await full.getByRole('button', { name: 'Sair da tela inteira' }).press('Enter');
    await expect.poll(() => page.evaluate(() => Boolean(document.fullscreenElement))).toBe(false);
  }

  const review = page.locator('[data-nexus-video]').nth(1);
  for (const second of [4, 8, 12]) {
    await review.getByRole('button', { name: 'Ir para 0:' + String(second).padStart(2, '0'), exact: true }).press('Enter');
    await expect.poll(() => review.locator('video').evaluate(element => element.currentTime)).toBeCloseTo(second);
  }
  await review.getByRole('button', { name: 'Solicitar alterações' }).press('Enter');
  await expect(review.getByRole('status')).toHaveText('Alterações solicitadas para a vinheta.');
  await review.getByRole('button', { name: 'Aprovar vinheta' }).press('Enter');
  await expect(review.getByRole('status')).toHaveText('Vinheta aprovada.');

  const chapter = page.locator('[data-nexus-video]').nth(2);
  const excerpts = [['Introdução', 0], ['Primeiro trecho', 4], ['Segundo trecho', 8], ['Final', 12]];
  for (const [label, seconds] of excerpts) {
    await chapter.getByRole('button', { name: label, exact: true }).press('Enter');
    await expect.poll(() => chapter.locator('video').evaluate(element => element.currentTime)).toBeCloseTo(seconds);
  }
  if (!offline && await page.evaluate(() => document.fullscreenEnabled)) {
    await chapter.getByRole('button', { name: 'Tela inteira', exact: true }).press('Enter');
    await expect.poll(() => page.evaluate(() => Boolean(document.fullscreenElement))).toBe(true);
    await chapter.getByRole('button', { name: 'Sair da tela inteira' }).press('Enter');
    await expect.poll(() => page.evaluate(() => Boolean(document.fullscreenElement))).toBe(false);
  }

  for (const [label, seconds] of excerpts) {
    const clip = page.locator('[data-nexus-clips]').getByRole('button', { name: label, exact: true });
    await clip.press('Enter');
    const dialog = page.getByRole('dialog', { name: label, exact: true });
    const excerpt = dialog.locator('video');
    await expect(dialog.getByRole('button', { name: 'Fechar clipe' })).toBeFocused();
    await expect.poll(() => excerpt.evaluate(element => element.currentTime)).toBeCloseTo(seconds);
    if (seconds === 8) {
      await excerpt.evaluate(async element => {
        await element.play();
        element.currentTime = 11.91;
      });
      await expect.poll(() => excerpt.evaluate(element => element.paused)).toBe(true);
      await expect.poll(() => excerpt.evaluate(element => element.currentTime)).toBeCloseTo(12, 2);
      await excerpt.evaluate(element => element.play());
      await expect.poll(() => excerpt.evaluate(element => element.currentTime)).toBeLessThan(9);
    }
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(clip).toBeFocused();
    await expect(page.locator('[data-nexus-clips] video')).toHaveJSProperty('paused', true);
  }
}

async function checkScrolling(page, rtl = false) {
  const list = page.getByRole('region', { name: 'Lista de eventos' });
  await page.getByRole('button', { name: 'Ir ao fim' }).press('Enter');
  await expect.poll(() => list.evaluate(el => el.scrollHeight - el.clientHeight - el.scrollTop)).toBeLessThan(2);
  await page.getByRole('button', { name: 'Ir ao início' }).press('Enter');
  await expect.poll(() => list.evaluate(el => el.scrollTop)).toBe(0);
  await list.press('PageDown');
  await expect.poll(() => list.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  const table = page.getByRole('region', { name: 'Tabela rolável de protocolos' });
  await table.press(rtl ? 'ArrowLeft' : 'ArrowRight');
  await expect.poll(() => table.evaluate(el => Math.abs(el.scrollLeft))).toBeGreaterThan(0);
  await table.press('ArrowDown');
  await expect.poll(() => table.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
  const strip = page.getByRole('region', { name: 'Faixa de equipes' });
  await strip.press(rtl ? 'ArrowLeft' : 'ArrowRight');
  await expect.poll(() => strip.evaluate(el => Math.abs(el.scrollLeft))).toBeGreaterThan(0);
  const indicator = page.locator('[data-scroll-indicator]');
  await page.getByRole('region', { name: 'Lista com indicador persistente' }).press('End');
  await expect.poll(() => indicator.evaluate(el => el.value)).toBeGreaterThan(95);
  const persistent = page.getByRole('region', { name: 'Lista com indicador persistente' });
  await persistent.press('Home');
  await expect.poll(() => indicator.evaluate(el => el.value)).toBe(0);
  const wide = page.getByRole('region', { name: 'Lista com trilho largo' });
  await expect(wide).toHaveCSS('scrollbar-width', 'auto');
  await wide.press('End');
  await expect.poll(() => wide.evaluate(el => el.scrollHeight - el.clientHeight - el.scrollTop)).toBeLessThan(2);
  const message = page.getByLabel('Mensagem para a equipe');
  await message.fill('Abrir revisão no próximo turno.');
  await message.press('Enter');
  const history = page.getByRole('region', { name: 'Histórico da equipe' });
  await expect(history.getByText('Você: Abrir revisão no próximo turno.')).toBeVisible();
  await expect.poll(() => history.evaluate(el => el.scrollHeight - el.clientHeight - el.scrollTop)).toBeLessThan(2);
  await expect(message).toBeFocused();
}

async function checkRating(page) {
  const first = page.getByRole('group', { name: 'Avaliação do protocolo NX-301' });
  await first.getByRole('radio', { name: '2 estrelas' }).press('Space');
  await first.getByRole('radio', { name: '2 estrelas' }).press('ArrowDown');
  await expect(first.getByRole('radio', { name: '3 estrelas' })).toBeChecked();
  await expect(first.locator('[data-filled]')).toHaveCount(3);
  const locked = page.getByRole('group', { name: 'Avaliação entregue para NX-303' });
  const second = page.getByRole('group', { name: 'Avaliação do protocolo NX-302' });
  await expect(second.getByRole('radio', { name: '3 estrelas' })).toBeChecked();
  for (const group of [first, second, locked]) await expect(group.getByRole('radio')).toHaveCount(5);
  for (const score of [1, 2, 3, 4, 5]) {
    const label = score === 1 ? '1 estrela' : score + ' estrelas';
    for (const group of [first, second]) {
      const control = group.getByRole('radio', { name: label, exact: true });
      await control.press('Space');
      await expect(control).toBeChecked();
      await expect(group.locator('[data-filled]')).toHaveCount(score);
    }
    await expect(locked.getByRole('radio', { name: label, exact: true })).toBeDisabled();
  }
  await expect(locked.getByRole('radio', { name: '4 estrelas' })).toBeDisabled();
  await expect(locked.getByRole('radio', { name: '4 estrelas' })).toBeChecked();
  await expect(page.getByRole('img', { name: '3,5 de 5' })).toBeVisible();
  const sample = id => page.locator('section#exemplo-' + id + ', section[aria-labelledby="exemplo-' + id + '"]');
  const readOnly = sample('leitura');
  for (const [label, segments] of [
    ['4 de 5', ['100%', '100%', '100%', '100%', '0%']],
    ['3,5 de 5', ['100%', '100%', '100%', '50%', '0%']],
    ['4,2 de 5', ['100%', '100%', '100%', '100%', '20%']],
    ['4,5 de 5', ['100%', '100%', '100%', '100%', '50%']],
  ]) {
    const stars = readOnly.getByRole('img', { name: label, exact: true }).locator('[data-full]');
    const values = await stars.evaluateAll(children => children.map(child => parseFloat(child.style.getPropertyValue('--rating-fill'))));
    assert.deepEqual(values.map(Math.round), segments.map(parseFloat));
  }
  await expect(sample('leitura').locator('[data-full="♥"]')).toHaveCount(5);
  for (const [index, value] of [4, 6, 9, 28, 53].entries()) {
    await expect(sample('resumo').getByRole('meter', { name: 'Proporção da nota ' + (index + 1), exact: true }))
      .toHaveAttribute('value', String(value));
  }
  await expect(sample('recentes').getByRole('article')).toHaveCount(4);
  const image = sample('recentes').locator('article img');
  await expect(image).toBeVisible();
  await expect.poll(() => image.evaluate(element => element.complete && element.naturalWidth > 0)).toBe(true);
  for (const [label, value] of [['Qualidade', 5], ['Prazo', 4], ['Comunicação', 4], ['Orçamento', 5]]) {
    await page.getByRole('group', { name: label }).getByRole('radio', { name: value + ' estrelas' }).press('Space');
  }
  await page.getByRole('button', { name: 'Registrar avaliação' }).press('Enter');
  await expect(page.getByText('Avaliação registrada. Média: 4,5 de 5.', { exact: true })).toBeVisible();
  const recommendation = page.getByRole('group', { name: 'Probabilidade de recomendar' });
  await expect(recommendation.getByRole('radio')).toHaveCount(11);
  for (let score = 0; score <= 10; score++) {
    const choice = recommendation.getByRole('radio', { name: String(score), exact: true });
    await choice.press('Space');
    await expect(choice).toBeChecked();
    await expect(page.getByText('Recomendação: ' + score + ' de 10.', { exact: true })).toBeVisible();
  }
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
}

async function checkAlerts(page, audit) {
  const section = id => page.locator('section#exemplo-' + id + ', section[aria-labelledby="exemplo-' + id + '"]');
  const roles = [
    ['primary', 'Operação disponível'],
    ['secondary', 'Registro de referência'],
    ['success', 'Revisão concluída'],
    ['info', 'Conferência agendada'],
    ['warning', 'Prazo próximo'],
    ['danger', 'Falha ao salvar'],
  ];
  await expect(section('cores').locator('.alert')).toHaveCount(6);
  await expect(section('icones').locator('.alert')).toHaveCount(5);
  for (const [color, title] of roles) {
    await expect(section('cores').locator('.alert-' + color).getByText(title, { exact: true })).toBeVisible();
    if (color === 'secondary') continue;
    const illustrated = section('icones').locator('.alert-' + color);
    await expect(illustrated.getByText(title, { exact: true })).toBeVisible();
    const icon = illustrated.locator('.nexus-alert-symbol');
    await expect(icon).toBeVisible();
    await expect(icon).toHaveAttribute('aria-hidden', 'true');
  }
  for (const [color, title] of [['success', 'Dossiê enviado'], ['danger', 'Um anexo ficou de fora']]) {
    const alert = section('hierarquia').locator('.alert-' + color);
    await expect(alert.getByRole('heading', { name: title, level: 3 })).toBeVisible();
    await expect(alert.locator('p')).toBeVisible();
  }
  for (const title of ['Operação disponível', 'Revisão concluída', 'Prazo próximo']) {
    const message = section('dispensar').getByRole('region', { name: title });
    const dismiss = message.getByRole('button', { name: 'Dispensar aviso: ' + title });
    const restore = message.getByRole('button', { name: 'Restaurar aviso: ' + title });
    await dismiss.press('Enter');
    await expect(section('dispensar').locator('.alert:visible')).toHaveCount(2);
    await expect(restore).toBeFocused();
    await expect(message.getByRole('status')).toHaveText('Aviso dispensado.');
    await restore.press('Space');
    await expect(section('dispensar').locator('.alert:visible')).toHaveCount(3);
    await expect(dismiss).toBeFocused();
    await expect(message.getByRole('status')).toHaveText('Aviso restaurado.');
  }

  const actions = section('acoes');
  const steps = actions.getByText('Ver próximos passos', { exact: true });
  const hours = actions.getByText('Consultar horários', { exact: true });
  await steps.press('Enter');
  await hours.press('Enter');
  const guidance = actions.getByText('Abra a fila de Operações e revise os registros com status Pendente.', { exact: true });
  const schedule = actions.getByText('De segunda a sexta, entre 19h e 20h, no fuso configurado pela equipe.', { exact: true });
  await expect(guidance).toBeVisible();
  await expect(schedule).toBeVisible();
  await hours.press('Space');
  await expect(schedule).toBeHidden();
  const dismissDeadline = actions.getByRole('button', { name: 'Dispensar aviso de prazo' });
  await dismissDeadline.press('Enter');
  await expect(guidance).toBeHidden();
  await expect(hours).toBeVisible();
  const restoreDeadline = actions.getByRole('button', { name: 'Restaurar aviso de prazo' });
  await expect(restoreDeadline).toBeFocused();
  await restoreDeadline.press('Enter');
  await expect(dismissDeadline).toBeFocused();
  await expect(guidance).toBeVisible();

  const submit = page.getByRole('button', { name: 'Validar contato' });
  const summary = page.getByRole('region', { name: 'Revise o formulário' });
  const name = page.getByLabel('Nome completo');
  const email = page.getByLabel('E-mail de trabalho');
  await submit.press('Enter');
  await expect(summary).toBeFocused();
  await expect(summary.getByRole('link')).toHaveCount(2);
  await audit(page);
  await summary.getByRole('link', { name: 'Informe o nome completo.' }).press('Enter');
  await expect(name).toBeFocused();
  await name.fill('   ');
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  await name.fill('Pessoa de teste');
  await expect(summary.getByRole('link')).toHaveCount(1);
  await summary.getByRole('link', { name: 'Informe um e-mail válido.' }).press('Enter');
  await expect(email).toBeFocused();
  await email.fill('endereco-incompleto');
  await expect(email).toHaveAttribute('aria-invalid', 'true');
  await email.fill('nexus@example.test');
  await expect(summary).toBeHidden();
  await expect(email).not.toHaveAttribute('aria-invalid', 'true');
  await submit.press('Enter');
  await expect(page.getByText('Contato validado nesta demonstração.', { exact: true })).toBeVisible();
  await audit(page);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
}

async function checkTabs(page, rtl = false) {
  const lists = [
    ['Áreas do projeto', ['Resumo', 'Produção (3)', 'Arquivos (2)']],
    ['Perspectivas da operação', ['Visão geral', 'Atividade', 'Relatórios']],
    ['Período do relatório', ['Semana', 'Mês', 'Ano']],
    ['Acompanhamento da operação', ['Visão geral', 'Tarefas (4)', 'Faturas Pendente', 'Comentários Novo']],
    ['Preferências', ['Perfil', 'Segurança', 'Notificações', 'Cobrança']],
    ['Arquivos por tipo', ['Todos', 'Fotos', 'Vídeos', 'Documentos']],
    ['Agrupar faturas por situação', ['Pago', 'Enviado', 'Vencido', 'Rascunho']],
  ];

  for (const [label, names] of lists) {
    const list = page.getByRole('tablist', { name: label, exact: true });
    const tabs = list.getByRole('tab');
    const vertical = label === 'Preferências';
    const next = vertical ? 'ArrowDown' : rtl ? 'ArrowLeft' : 'ArrowRight';
    const previous = vertical ? 'ArrowUp' : rtl ? 'ArrowRight' : 'ArrowLeft';
    const first = tabs.first();
    const last = tabs.nth(names.length - 1);
    const panels = list.locator('..').locator('[role="tabpanel"]');
    await expect(tabs).toHaveCount(names.length + (label === 'Áreas do projeto' ? 1 : 0));
    await expect(first).toHaveAttribute('aria-selected', 'true');
    await first.focus();
    for (const [index, name] of names.entries()) {
      const tab = list.getByRole('tab', { name, exact: true });
      if (index) await page.keyboard.press(next);
      await expect(tab).toBeFocused();
      await expect(tab).toHaveAttribute('aria-selected', 'true');
      await expect(list.locator('[role="tab"][tabindex="0"]')).toHaveCount(1);
      const panel = panels.nth(index);
      await expect(tab).toHaveAttribute('aria-controls', await panel.getAttribute('id'));
      await expect(panel).toHaveAccessibleName(name);
      await expect(panels.filter({ visible: true })).toHaveCount(1);
      await expect(panel).toBeVisible();
    }
    await page.keyboard.press(next);
    await expect(first).toBeFocused();
    await page.keyboard.press(previous);
    await expect(last).toBeFocused();
    await page.keyboard.press('Home');
    await expect(first).toBeFocused();
    await page.keyboard.press('End');
    await expect(last).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(panels.nth(names.length - 1)).toBeFocused();
    await first.click();
    await expect(first).toHaveAttribute('aria-selected', 'true');
  }

  const disabled = page.getByRole('tab', { name: 'Chat', exact: true });
  await expect(disabled).toBeDisabled();
  await expect(disabled).toHaveAttribute('aria-selected', 'false');
  await expect(page.locator('#tabs-project-panel-3')).toBeHidden();

  const justified = page.getByRole('tablist', { name: 'Agrupar faturas por situação' });
  const widths = await justified.getByRole('tab').evaluateAll(tabs => tabs.map(tab => tab.getBoundingClientRect().width));
  assert.ok(Math.max(...widths) - Math.min(...widths) <= 1, 'As abas justificadas devem ter a mesma largura.');

  const group = page.getByRole('group', { name: 'Situação das faturas' });
  const total = group.getByRole('status');
  await expect(total).toHaveText('11 faturas nos status selecionados.');
  for (const [name, checked, expected] of [
    ['Pago (7)', false, '4 faturas'],
    ['Enviado (4)', false, '0 faturas'],
    ['Rascunho (1)', true, '1 fatura'],
    ['Vencido (2)', true, '3 faturas'],
    ['Enviado (4)', true, '7 faturas'],
    ['Pago (7)', true, '14 faturas'],
  ]) {
    const filter = group.getByRole('checkbox', { name, exact: true });
    await filter.press('Space');
    await expect(filter).toBeChecked({ checked });
    await expect(total).toHaveText(expected + ' nos status selecionados.');
  }
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
}

async function checkAccordion(page, audit) {
  const example = id => page.locator('section#exemplo-' + id + ', section[aria-labelledby="exemplo-' + id + '"]');
  const groups = [
    ['padrao', ['Recebimento', 'Triagem', 'Encaminhamento', 'Conclusão'], ['Recebimento']],
    ['sem-contorno', ['Conta e acesso', 'Horário de atendimento', 'Prorrogação', 'Histórico'], []],
    ['conteudo', ['Conferência inicial', 'Registro de evidências', 'Revisão de qualidade'], ['Conferência inicial']],
  ];
  for (const [id, titles, initial] of groups) {
    const accordion = example(id).locator('.nexus-accordion');
    const headers = accordion.locator('summary');
    const openHeaders = accordion.locator('details[open] > summary');
    await expect(headers).toHaveText(titles);
    await expect(openHeaders).toHaveText(initial);

    if (initial.length) await headers.first().press('Space');
    await expect(openHeaders).toHaveCount(0);
    await headers.first().focus();
    for (const [index, title] of titles.entries()) {
      const header = headers.nth(index);
      await expect(header).toBeFocused();
      await header.press('Enter');
      await expect(openHeaders).toHaveText([title]);
      const panel = header.locator('..').locator('.nexus-accordion-panel');
      await expect(panel).toBeVisible();
      if (id === 'conteudo' && index === 0) {
        const trigger = panel.getByRole('button', { name: 'Ver lista de conferência' });
        const checklist = panel.locator('#accordion-checklist');
        await expect(checklist).toBeHidden();
        await page.keyboard.press('Tab');
        await expect(trigger).toBeFocused();
        await trigger.press('Space');
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');
        await expect(checklist.getByRole('listitem')).toHaveText(['Protocolo da unidade', 'Comprovante de abertura']);
        await audit(page);
        await trigger.press('Enter');
        await expect(checklist).toBeHidden();
        await expect(trigger).toHaveAttribute('aria-expanded', 'false');
      }
      if (index < titles.length - 1) await page.keyboard.press('Tab');
    }
    await headers.last().press('Space');
    await expect(openHeaders).toHaveCount(0);
  }

  const simultaneous = example('simultaneos').locator('.nexus-accordion');
  const headers = simultaneous.locator('summary');
  const openHeaders = simultaneous.locator('details[open] > summary');
  await expect(headers).toHaveText(['Prazo de triagem', 'Prazo de atendimento', 'Exceções de prazo']);
  await expect(openHeaders).toHaveText(['Prazo de triagem', 'Prazo de atendimento']);
  await headers.last().click();
  await expect(openHeaders).toHaveCount(3);
  await headers.first().press('Space');
  await expect(openHeaders).toHaveText(['Prazo de atendimento', 'Exceções de prazo']);
  await headers.nth(1).press('Enter');
  await expect(openHeaders).toHaveText(['Exceções de prazo']);
  await headers.last().press('Space');
  await expect(openHeaders).toHaveCount(0);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
}

async function checkDisclosures(page, audit) {
  const showTerms = page.getByRole('button', { name: 'Mostrar condições' });
  const termsLink = page.getByRole('button', { name: 'Termos do atendimento' });
  const terms = page.locator('#disclosure-terms');
  await expect(terms).toBeHidden();
  await showTerms.press('Enter');
  await expect(terms).toBeVisible();
  await expect(termsLink).toHaveAttribute('aria-expanded', 'true');
  await termsLink.press('Space');
  await expect(termsLink).toBeFocused();
  await expect(showTerms).toHaveAttribute('aria-expanded', 'false');
  await expect(terms).toBeHidden();
  await termsLink.press('Enter');
  await expect(showTerms).toHaveAttribute('aria-expanded', 'true');
  await expect(terms).toBeVisible();

  const lateral = page.getByRole('button', { name: 'Alternar resumo lateral' });
  const sidebar = page.locator('#disclosure-sidebar');
  await lateral.press('Enter');
  await expect(sidebar).toBeVisible();
  await expect(sidebar).toHaveCSS('border-inline-start-width', '4px');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(sidebar).toHaveCSS('animation-name', 'none');
  await page.emulateMedia({ reducedMotion: null });

  const team = page.getByRole('button', { name: 'Equipe', exact: true });
  const deadline = page.getByRole('button', { name: 'Prazo', exact: true });
  const both = page.getByRole('button', { name: 'Ambos', exact: true });
  const teamPanel = page.locator('#disclosure-team');
  const deadlinePanel = page.locator('#disclosure-deadline');
  await team.press('Space');
  await expect(teamPanel).toBeVisible();
  await expect(deadlinePanel).toBeHidden();
  await expect(both).toHaveAttribute('aria-expanded', 'false');
  await both.press('Enter');
  await expect(team).toHaveAttribute('aria-expanded', 'true');
  await expect(deadline).toHaveAttribute('aria-expanded', 'true');
  await expect(both).toHaveAttribute('aria-expanded', 'true');
  await team.press('Space');
  await expect(teamPanel).toBeHidden();
  await expect(deadlinePanel).toBeVisible();
  await expect(both).toHaveAttribute('aria-expanded', 'false');
  await both.press('Enter');
  await both.press('Enter');
  await expect(teamPanel).toBeHidden();
  await expect(deadlinePanel).toBeHidden();

  const more = page.getByRole('button', { name: 'Exibir mais', exact: true });
  const less = page.getByRole('button', { name: 'Exibir menos', exact: true });
  await more.press('Enter');
  await expect(less).toBeFocused();
  await expect(page.locator('#disclosure-extra')).toBeVisible();
  await less.press('Space');
  await expect(more).toBeFocused();
  await expect(page.locator('#disclosure-extra')).toBeHidden();

  const table = page.getByRole('table', { name: 'Solicitações em acompanhamento' });
  const row = table.locator('#disclosure-row');
  const details = table.getByRole('button', { name: 'Detalhes do registro' });
  await expect(row).toBeHidden();
  await details.press('Enter');
  await expect(row).toBeVisible();
  await expect(row.locator('td')).toHaveAttribute('colspan', '2');

  const advanced = page.getByRole('button', { name: 'Opções avançadas' });
  const notes = page.getByLabel('Observação');
  await expect(notes).toBeHidden();
  await advanced.press('Enter');
  await page.keyboard.press('Tab');
  await expect(notes).toBeFocused();
  await notes.fill('Revisão do turno');
  await advanced.press('Enter');
  await expect(notes).toBeHidden();
  await expect(advanced).toBeFocused();
  await advanced.press('Space');
  await expect(notes).toHaveValue('Revisão do turno');
  await audit(page);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
}

async function checkBadges(page, audit) {
  const example = id => page.locator('section#exemplo-' + id + ', section[aria-labelledby="exemplo-' + id + '"]');
  const tones = ['Aberta', 'Em triagem', 'Concluída', 'Em acompanhamento', 'Prazo próximo', 'Vencida', 'Rascunho'];
  await expect(example('solidas').locator('.nexus-badge[data-style="solid"]')).toHaveText(tones);
  await expect(example('suaves').locator('.nexus-badge[data-style="soft"]')).toHaveText(tones.slice(0, 6));
  await expect(example('capsulas').locator('.nexus-badge[data-shape="pill"]')).toHaveText([tones[0], tones[2], tones[4], tones[5]]);
  const icons = example('icones').locator('.nexus-badge');
  await expect(icons).toHaveText(['✓ Concluída', '→ Aberta', 'i Em acompanhamento', '! Vencida']);
  await expect(icons.locator('[aria-hidden="true"]')).toHaveCount(4);
  await expect(example('contadores').locator('.nexus-badge')).toHaveText(['8 abertas', '4 em triagem', '12 arquivadas', '2 vencidas', '3 novas']);
  await expect(example('titulos').locator('.nexus-badge')).toHaveText(['Em operação', 'Verificada', 'Validado', 'Rascunho', 'Pendente']);
  await expect(page.getByRole('heading', { name: 'Central de solicitações Em operação' })).toBeVisible();
  await expect(page.getByLabel('Protocolo Validado')).toHaveValue('NX-0248');
  const table = page.getByRole('table', { name: 'Situação dos chamados' });
  await expect(table.locator('tbody .nexus-badge')).toHaveText(['Vencida', 'Aberta', 'Concluída', 'Em triagem']);

  const tags = example('tags').getByRole('list', { name: 'Etiquetas atuais' });
  const input = page.getByLabel('Nova etiqueta');
  const status = example('tags').getByRole('status');
  const remove = name => tags.getByRole('button', { name: 'Remover etiqueta ' + name, exact: true });
  await expect(tags.getByRole('listitem')).toHaveCount(3);
  await input.press('Enter');
  await expect(status).toHaveText('Informe o nome da etiqueta.');
  await input.fill('  infraestrutura  ');
  await input.press('Enter');
  await expect(status).toHaveText('Essa etiqueta já existe.');
  await expect(tags.getByRole('listitem')).toHaveCount(3);
  await input.fill('Operação <local>');
  await input.press('Enter');
  await expect(remove('Operação <local>')).toBeVisible();
  await expect(status).toHaveText('Etiqueta adicionada: Operação <local>.');
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('');
  await audit(page);
  for (const [name, next] of [
    ['Operação <local>', 'Prioridade'],
    ['Unidade regional', 'Prioridade'],
    ['Prioridade', 'Infraestrutura'],
    ['Infraestrutura', ''],
  ]) {
    await remove(name).press('Space');
    await expect(remove(name)).toHaveCount(0);
    await expect(status).toHaveText('Etiqueta removida: ' + name + '.');
    await expect(next ? remove(next) : input).toBeFocused();
  }
  await expect(tags.getByRole('listitem')).toHaveCount(0);

  const longName = 'W'.repeat(48);
  await input.fill(longName);
  await input.press('Enter');
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
  await remove(longName).scrollIntoViewIfNeeded();
  await expect(remove(longName)).toBeInViewport({ ratio: 1 });
  await remove(longName).press('Space');
  await expect(input).toBeFocused();
  await expect(tags.getByRole('listitem')).toHaveCount(0);
}

async function checkNotices(page, audit, rtl = false) {
  await page.clock.install();
  const compact = page.locator('[data-notice-card][data-duration="6000"]');
  await page.getByRole('button', { name: 'Ver aviso compacto' }).click();
  await expect(compact).toBeVisible();
  await compact.hover();
  await page.clock.fastForward(7000);
  await expect(compact).toBeVisible();
  await page.mouse.move(0, 0);
  await page.clock.fastForward(7000);
  await expect(compact).toBeHidden();
  const compactTrigger = page.getByRole('button', { name: 'Ver aviso compacto', exact: true });
  await compactTrigger.press('Enter');
  await page.keyboard.press('Tab');
  await expect(compact.getByRole('button', { name: /Fechar aviso/ })).toBeFocused();
  await page.clock.fastForward(8000);
  await expect(compact).toBeVisible();
  await page.keyboard.press('Shift+Tab');
  await expect(compactTrigger).toBeFocused();
  await page.clock.fastForward(8000);
  await expect(compact).toBeHidden();
  const comment = page.getByRole('button', { name: 'Receber comentário' });
  await comment.click();
  await page.clock.fastForward(10000);
  await expect(page.getByLabel('Resposta')).toBeVisible();
  await page.getByLabel('Resposta').fill('Recebido pela equipe.');
  await page.getByRole('button', { name: 'Responder', exact: true }).click();
  await expect(comment).toBeFocused();
  await expect(page.getByText('Resposta registrada: Recebido pela equipe.', { exact: true })).toBeVisible();
  await comment.click();
  await page.getByRole('button', { name: 'Adiar', exact: true }).click();
  await expect(page.getByText('Comentário adiado.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Arquivar minuta' }).click();
  const activeDraft = page.locator('[data-notice-record]');
  await expect(activeDraft).toBeHidden();
  await page.getByRole('button', { name: 'Desfazer', exact: true }).click();
  await expect(activeDraft).toBeVisible();
  await expect(page.getByText('Arquivamento desfeito.', { exact: true })).toBeVisible();
  for (const [position, label] of [
    ['top-start', 'Topo no início'], ['top-center', 'Topo ao centro'], ['top-end', 'Topo no fim'],
    ['bottom-start', 'Base no início'], ['bottom-end', 'Base no fim'],
  ]) {
    await page.getByRole('button', { name: label, exact: true }).click();
    const notice = page.locator('[data-position="' + position + '"]');
    const box = await notice.boundingBox();
    const { width, height } = page.viewportSize();
    if (position.startsWith('top')) assert.ok(Math.abs(box.y - 16) < 1, position);
    else assert.ok(Math.abs(height - box.y - box.height - 16) < 1, position);
    const left = position.endsWith(rtl ? 'end' : 'start');
    const right = position.endsWith(rtl ? 'start' : 'end');
    if (left) assert.ok(Math.abs(box.x - 16) < 1, position);
    if (position.endsWith('center')) assert.ok(Math.abs(width - 2 * box.x - box.width) < 1, position);
    if (right) assert.ok(Math.abs(width - box.x - box.width - 16) < 1, position);
    await notice.getByRole('button', { name: /Fechar aviso/ }).click();
    await expect(notice).toBeHidden();
  }
  for (const [label, title] of [
    ['Ver aviso com título', 'Registro atualizado'],
    ['Mostrar sucesso', 'Importação concluída'],
    ['Mostrar atenção', 'Revisão necessária'],
    ['Mostrar falha', 'Importação interrompida'],
    ['Simular envio', 'Solicitação enviada'],
    ['Simular envio de arquivos', 'Dois arquivos recebidos'],
    ['Simular arquivamento', 'Item arquivado'],
    ['Simular comentário', 'Novo comentário'],
  ]) {
    const trigger = page.getByRole('button', { name: label, exact: true });
    const card = page.getByRole('article', { name: title, exact: true });
    await trigger.press('Enter');
    await expect(card).toBeVisible();
    await expect(card.locator('[data-notice-message]')).not.toBeEmpty();
    if (label === 'Mostrar atenção') await audit(page);
    await card.getByRole('button', { name: /Fechar aviso/ }).press('Space');
    await expect(card).toBeHidden();
    await expect(trigger).toBeFocused();
  }
}

async function checkMenus(page, audit) {
  const actionsMenu = page.getByRole('button', { name: 'Ações do registro', exact: true });
  await actionsMenu.focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('menuitem', { name: 'Renomear' })).toBeFocused();
  await page.keyboard.press('End');
  await expect(page.getByRole('menuitem', { name: 'Excluir' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(actionsMenu).toBeFocused();
  const above = page.getByRole('button', { name: 'Acima', exact: true });
  await above.click();
  const opening = page.getByRole('menu', { name: 'Acima' });
  await expect(opening).toBeVisible();
  if (page.viewportSize().height >= 800) assert.ok((await opening.boundingBox()).y < (await above.boundingBox()).y);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Situação: aberta', exact: true }).click();
  await page.getByRole('menuitem', { name: 'Em análise' }).click();
  await expect(page.getByRole('button', { name: 'Situação: em análise', exact: true })).toBeFocused();
  const filter = page.getByRole('button', { name: 'Filtrar por situação' });
  await filter.evaluate(button => window.scrollBy(0, button.getBoundingClientRect().bottom - window.innerHeight + 24));
  await filter.click();
  const filterPanel = page.locator('#menu-filter');
  await expect(filterPanel).toBeVisible();
  const triggerBox = await filter.boundingBox();
  const panelBox = await filterPanel.boundingBox();
  assert.ok(panelBox.y + panelBox.height <= triggerBox.y || panelBox.y >= triggerBox.y + triggerBox.height);
  await filter.click();
  await expect(filterPanel).toBeHidden();
  await expect(filter).toBeFocused();
  await filter.press('Enter');
  await expect(filterPanel.getByRole('checkbox').first()).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(filterPanel).toBeHidden();
  await expect(filter).toBeFocused();
  await filter.click();
  await page.getByRole('checkbox', { name: 'Aberto', exact: true }).check();
  await page.getByRole('checkbox', { name: 'Concluído', exact: true }).check();
  await page.getByRole('button', { name: 'Aplicar filtros' }).click();
  await expect(page.getByText('Filtros: Aberto, Concluído.', { exact: true })).toBeVisible();
  await actionsMenu.click();
  await audit(page);
  await page.keyboard.press('Escape');

  for (const [label, choice] of [
    ['Ações do protocolo', 'Ver detalhes'],
    ['Exportar', 'CSV'],
    ['Mais ações', 'Marcar para revisão'],
    ['Centralizado', 'Conferir prazo'],
    ['À frente', 'Conferir prazo'],
    ['Atrás', 'Conferir prazo'],
    ['Alinhado ao fim', 'Conferir prazo'],
    ['Perfil de Camila Rocha', 'Ver preferências'],
  ]) {
    const trigger = page.getByRole('button', { name: label, exact: true });
    await trigger.click();
    const panel = page.getByRole('menu', { name: label, exact: true });
    await expect(panel.getByRole('menuitem', { name: choice, exact: true })).toBeFocused();
    const box = await panel.boundingBox();
    const { width, height } = page.viewportSize();
    assert.ok(box.x >= 0 && box.x + box.width <= width && box.y >= 0 && box.y + box.height <= height, label);
    if (label === 'Perfil de Camila Rocha') await expect(panel.getByText('Atendimento regional')).toBeVisible();
    await trigger.click();
    await expect(panel).toBeHidden();
    await expect(trigger).toBeFocused();
  }
  for (const size of ['Pequeno', 'Padrão', 'Grande']) {
    const trigger = page.getByRole('button', { name: 'Opções · ' + size, exact: true });
    const group = trigger.locator('../..');
    await group.getByRole('button', { name: 'Enviar', exact: true }).press('Enter');
    await expect(group.getByRole('status')).toHaveText('Relatório enviado para a fila local.');
    await trigger.press('ArrowUp');
    await expect(group.getByRole('menuitem', { name: 'Pré-visualizar' })).toBeFocused();
    await page.keyboard.press('Home');
    await page.keyboard.press('Enter');
    await expect(group.getByRole('status')).toHaveText('Rascunho salvo.');
    await expect(trigger).toBeFocused();
  }
  for (const [index, [choice, result]] of [
    ['Renomear', 'Renomeação selecionada.'],
    ['Duplicar', 'Cópia adicionada à fila.'],
    ['Compartilhar', 'Compartilhamento selecionado.'],
    ['Arquivar', 'Registro arquivado.'],
    ['Exportar como PDF', 'Exportação PDF enfileirada.'],
    ['Excluir', 'Exclusão selecionada nesta demonstração.'],
  ].entries()) {
    await actionsMenu.press('ArrowDown');
    const item = page.getByRole('menuitem', { name: choice, exact: true });
    await expect(item).toHaveAttribute('tabindex', '-1');
    if (index < 2) await page.keyboard.press(index === 0 ? 'Alt+r' : 'Alt+d');
    else await item.press('Enter');
    await expect(actionsMenu.locator('../..').getByRole('status')).toHaveText(result);
    await expect(actionsMenu).toBeFocused();
  }
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
}

async function checkDrawers(page, audit, rtl = false) {
  const staticTrigger = page.getByRole('button', { name: 'Abrir com fundo estático' });
  await staticTrigger.click();
  const staticDrawer = page.getByRole('dialog', { name: 'Painel com fundo estático' });
  await expect(staticDrawer.getByRole('button', { name: 'Fechar painel' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(staticDrawer).toBeVisible();
  await audit(page);
  const nonModalTrigger = page.getByRole('button', { name: 'Abrir sem fundo', exact: true });
  await staticDrawer.evaluate(dialog => {
    dialog.querySelector('[data-drawer-close]').click();
    dialog.ownerDocument.querySelector('[aria-controls="drawer-nobackdrop"]').click();
  });
  const nonModal = page.getByRole('dialog', { name: 'Painel sem fundo' });
  await expect(staticDrawer).toBeHidden();
  await expect(nonModal).toBeVisible();
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await expect(nonModal.getByRole('button', { name: 'Fechar painel' })).toBeFocused();
  assert.equal(await nonModal.evaluate(element => element.matches(':modal')), false);
  await page.keyboard.press('Escape');
  await expect(nonModal).toBeHidden();
  await expect(nonModalTrigger).toBeFocused();
  const overlayTrigger = page.getByRole('button', { name: 'Abrir com fundo', exact: true });
  await overlayTrigger.press('Enter');
  const overlay = page.getByRole('dialog', { name: 'Painel com fundo', exact: true });
  await expect(overlay).toBeVisible();
  assert.ok(await overlay.evaluate(element => element.matches(':modal')));
  await expect(page.locator('body')).not.toHaveCSS('overflow-y', 'hidden');
  if (page.viewportSize().width > 400) {
    const y = await page.evaluate(() => window.scrollY);
    const backdropX = rtl ? page.viewportSize().width - 2 : 2;
    await page.mouse.move(backdropX, 2);
    await page.mouse.wheel(0, 180);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(y);
    await page.mouse.click(backdropX, 2);
  } else {
    await page.keyboard.press('Escape');
  }
  await expect(overlay).toBeHidden();
  await expect(overlayTrigger).toBeFocused();

  for (const [edge, name] of [['start', 'início'], ['end', 'fim'], ['top', 'topo'], ['bottom', 'rodapé']]) {
    await page.getByRole('button', { name: 'Abrir no ' + name, exact: true }).click();
    const placed = page.locator('dialog[open][data-edge="' + edge + '"]');
    const { x, y, width, height } = await placed.boundingBox();
    if (edge === (rtl ? 'end' : 'start')) assert.ok(Math.abs(x) < 1);
    if (edge === (rtl ? 'start' : 'end')) assert.ok(Math.abs(page.viewportSize().width - x - width) < 1);
    if (edge === 'top') assert.ok(Math.abs(y) < 1);
    if (edge === 'bottom') assert.ok(Math.abs(page.viewportSize().height - y - height) < 1);
    await expect(page.locator('body')).toHaveCSS('overflow-y', 'hidden');
    await placed.getByRole('button', { name: 'Fechar painel' }).press('Space');
    await expect(page.locator('body')).not.toHaveCSS('overflow-y', 'hidden');
  }
  const record = page.getByRole('button', { name: 'Consultar chamado NX-248' });
  await record.press('Enter');
  const details = page.getByRole('dialog', { name: 'Detalhes do chamado' });
  await expect(details.getByText('Camila Rocha')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(record).toBeFocused();

  await page.getByRole('button', { name: 'Abrir filtros da fila' }).click();
  await audit(page);
  await page.getByRole('checkbox', { name: 'Em triagem' }).check();
  await page.getByRole('button', { name: 'Aplicar filtros' }).click();
  await expect(page.getByText('Filtros: Em triagem.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Abrir comentários' }).click();
  await page.getByLabel('Novo comentário').fill('Registro conferido.');
  await page.getByRole('button', { name: 'Adicionar comentário' }).click();
  await expect(page.getByText('3 comentários', { exact: true })).toBeVisible();
  await expect(page.getByText('Registro conferido.', { exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  const viewport = page.viewportSize();
  const inline = page.locator('[data-drawer-inline]');
  const heading = inline.getByRole('heading', { name: 'Resumo da fila' });
  const trigger = page.getByRole('button', { name: 'Abrir resumo da fila' });
  const dialog = page.getByRole('dialog', { name: 'Resumo da fila' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(inline).toBeVisible();
  await heading.focus();
  await page.setViewportSize({ width: 320, height: 500 });
  await expect(inline).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.press('Enter');
  await expect(dialog).toBeVisible();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(dialog).toBeHidden();
  await expect(heading).toBeFocused();
  await page.setViewportSize(viewport);
}

async function checkPagination(page, audit) {
  const short = page.getByRole('navigation', { name: 'Quatro páginas de solicitações' });
  const shortNext = short.getByRole('button', { name: 'Próxima' });
  await expect(short.getByRole('button', { name: /^Página [1-4]$/ })).toHaveCount(4);
  await shortNext.press('Enter');
  await expect(shortNext).toBeFocused();
  await expect(short.getByRole('button', { name: 'Página 2', exact: true })).toHaveAttribute('aria-current', 'page');
  await short.getByRole('button', { name: 'Página 4', exact: true }).press('Enter');
  await expect(shortNext).toBeDisabled();
  await expect(short.getByRole('button', { name: 'Página 4', exact: true })).toBeFocused();
  const long = page.getByRole('navigation', { name: 'Intervalo longo de solicitações' });
  await expect(long.getByRole('button', { name: 'Anterior' })).toBeDisabled();
  await expect(long.getByRole('button', { name: 'Página 3', exact: true })).toBeVisible();
  await expect(long.locator('span[aria-hidden="true"]')).toHaveText('…');
  await long.getByRole('button', { name: 'Próxima' }).press('Space');
  await expect(long.getByRole('button', { name: 'Página 2', exact: true })).toHaveAttribute('aria-current', 'page');
  await long.getByRole('button', { name: 'Página 10', exact: true }).click();
  await expect(long.getByRole('button', { name: 'Página 10', exact: true })).toHaveAttribute('aria-current', 'page');
  await expect(long.getByRole('button', { name: 'Próxima' })).toBeDisabled();
  await expect(page.getByText('Página 10 de 10. Itens 19 a 20.', { exact: true })).toBeVisible();
  await long.getByRole('button', { name: 'Anterior' }).press('Enter');
  await expect(long.getByRole('button', { name: 'Página 9', exact: true })).toHaveAttribute('aria-current', 'page');
  for (const [label, size, alignment] of [
    ['Pequena', 'btn-sm', 'normal'], ['Grande centralizada', 'btn-lg', 'center'], ['Padrão ao fim', null, 'end'],
  ]) {
    const nav = page.getByRole('navigation', { name: label, exact: true });
    const second = nav.getByRole('button', { name: 'Página 2', exact: true });
    if (size) await expect(second).toHaveClass(new RegExp(size));
    if (alignment === 'end') {
      // Chromium pode serializar flex-end como flow-end. Verifique também a posição real.
      await expect(nav).toHaveCSS('justify-content', /^(flex|flow)-end$/);
      const gap = await nav.evaluate(container => {
        const edge = getComputedStyle(container).direction === 'rtl' ? 'left' : 'right';
        const last = container.querySelectorAll('button');
        return Math.abs(container.getBoundingClientRect()[edge] - last[last.length - 1].getBoundingClientRect()[edge]);
      });
      assert.ok(gap <= 1, 'Último controle fora do fim lógico da paginação');
    } else {
      await expect(nav).toHaveCSS('justify-content', alignment);
    }
    await second.press('Enter');
    await expect(second).toHaveAttribute('aria-current', 'page');
  }
  const tableNavigation = page.getByRole('navigation', { name: 'Paginação da tabela' });
  await tableNavigation.getByRole('button', { name: 'Página 2', exact: true }).click();
  const pageTable = page.getByRole('table', { name: 'Protocolos em acompanhamento' });
  await expect(pageTable.getByRole('rowheader', { name: 'NX-244' })).toBeVisible();
  await expect(pageTable.getByRole('rowheader', { name: 'NX-241' })).toBeHidden();
  await tableNavigation.getByRole('button', { name: 'Próxima' }).press('Enter');
  await expect(pageTable.getByRole('rowheader', { name: 'NX-247' })).toBeVisible();
  await tableNavigation.getByRole('button', { name: 'Anterior' }).press('Enter');
  await tableNavigation.getByRole('button', { name: 'Página 1', exact: true }).press('Enter');
  await expect(pageTable.getByRole('rowheader', { name: 'NX-241' })).toBeVisible();
  await expect(pageTable.getByRole('columnheader', { name: 'Protocolo' })).toBeVisible();

  const adjacent = page.getByRole('navigation', { name: 'Navegação entre resultados' });
  await expect(adjacent.getByRole('button')).toHaveCount(2);
  await adjacent.getByRole('button', { name: 'Próxima' }).press('Enter');
  await adjacent.getByRole('button', { name: 'Anterior' }).press('Enter');
  await expect(adjacent.getByRole('button', { name: 'Próxima' })).toBeFocused();

  const progressive = page.locator('[data-nexus-load-more]');
  const more = progressive.getByRole('button', { name: 'Exibir mais' });
  await more.press('Enter');
  await expect(progressive.getByRole('status')).toHaveText('4 de 8 resultados.');
  await expect(progressive.getByRole('progressbar')).toHaveAttribute('value', '4');
  await more.press('Enter');
  await expect(progressive.getByRole('status')).toHaveText('6 de 8 resultados.');
  await more.press('Enter');
  const done = progressive.getByRole('button', { name: 'Todos os resultados exibidos' });
  await expect(done).toHaveAttribute('aria-disabled', 'true');
  await expect(done).toBeFocused();
  await expect(progressive.getByRole('progressbar')).toHaveAttribute('value', '8');
  const crumbs = page.getByRole('navigation', { name: 'Início › Atendimento › Solicitações', exact: true });
  await crumbs.getByRole('link', { name: 'Atendimento', exact: true }).click();
  await expect(page).toHaveURL(/#crumb-depth-2-1$/);
  await expect(crumbs.locator('[aria-current="page"]')).toHaveText('Solicitações');
  await expect(page.locator('#crumb-depth-2-1')).toBeFocused();
  for (const [trail, current, links] of [
    ['Início', 'Início', 0],
    ['Início › Atendimento', 'Atendimento', 1],
    ['Início › Painéis', 'Painéis', 1],
    ['Início › Central de serviços › Relatórios', 'Relatórios', 2],
    ['Início › Solicitações › NX-248', 'NX-248', 2],
  ]) {
    const nav = page.getByRole('navigation', { name: trail, exact: true });
    await expect(nav.getByRole('link')).toHaveCount(links);
    await expect(nav.locator('[aria-current="page"]')).toHaveText(new RegExp(current + '$'));
  }
  await expect(page.getByRole('navigation', { name: 'Início › Central de serviços › Relatórios' })
    .locator('[data-separator="arrow"][aria-hidden="true"]')).toHaveCount(2);
  await expect(page.getByRole('navigation', { name: 'Início › Solicitações › NX-248' })
    .locator('.nexus-crumbs')).toHaveAttribute('data-size', 'small');
  await audit(page);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
}

async function checkNavbar(page, audit) {
  const workspace = nav => page.locator('[data-nexus-workspace]').filter({ has: nav });
  const appBar = page.getByRole('navigation', { name: 'Barra da central de serviços' });
  const media = page.getByRole('navigation', { name: 'Navegação institucional' });
  const project = page.getByRole('navigation', { name: 'Navegação do projeto Atlas' });
  for (const [nav, entries] of [
    [appBar, [
      ['Visão geral', '12 solicitações aguardam triagem.'],
      ['Projetos', 'Três projetos estão em andamento.'],
      ['Calendário', 'Próxima reunião na quinta-feira, às 10h.'],
      ['Notificações (2)', 'Há duas atualizações sobre os prazos da fila.'],
    ]],
    [media, [
      ['Portfólio', 'Projetos de modernização das unidades de atendimento.'],
      ['Serviços', 'Triagem, acompanhamento e suporte às unidades.'],
      ['Sobre', 'A equipe acompanha melhorias nos serviços internos.'],
      ['Publicações', 'Guias de atendimento e relatórios trimestrais.'],
    ]],
    [project, [
      ['Resumo', 'Projeto Atlas · Modernização do atendimento.'],
      ['Produção (4)', 'Quatro entregas aguardam validação.'],
      ['Arquivos (3)', 'Três documentos foram revisados.'],
      ['Faturas', 'A fatura de fevereiro foi conferida.'],
    ]],
  ]) {
    const views = workspace(nav).locator('[data-workspace-view]');
    for (const [label, text] of entries) {
      const link = nav.getByRole('link', { name: label, exact: true });
      await link.press('Enter');
      await expect(link).toHaveAttribute('aria-current', 'location');
      await expect(nav.locator('[aria-current]')).toHaveCount(1);
      await expect(views.filter({ visible: true })).toHaveText([text]);
      await expect(views.filter({ visible: true })).toBeFocused();
    }
  }
  const clients = appBar.getByRole('button', { name: 'Clientes', exact: true });
  await clients.press('ArrowDown');
  const regional = appBar.getByRole('menuitem', { name: 'Unidades regionais' });
  await expect(regional).toBeFocused();
  await regional.press('Enter');
  await expect(appBar.getByRole('status')).toHaveText('Carteira de unidades regionais selecionada.');
  await expect(clients).toBeFocused();

  const search = appBar.getByRole('searchbox', { name: 'Buscar destino' });
  const status = workspace(appBar).locator('[data-workspace-status]');
  await search.press('Enter');
  await expect(status).toHaveText('Informe um destino para buscar.');
  await search.fill('sem correspondência');
  await search.press('Enter');
  await expect(status).toHaveText('Nenhum destino encontrado.');
  await expect(appBar.getByRole('link', { name: 'Notificações (2)' })).toHaveAttribute('aria-current', 'location');
  await search.fill('  CALENDARIO  ');
  await search.press('Enter');
  await expect(status).toHaveText('Destino encontrado: Calendário.');
  await expect(page.locator('#navbar-app-2')).toBeFocused();
  await expect(appBar.getByRole('link', { name: 'Calendário' })).toHaveAttribute('aria-current', 'location');

  const photo = page.locator('.nexus-workspace-media img');
  await expect(photo).toBeVisible();
  if (isStandalone(page)) await expect(photo).toHaveAttribute('src', /^data:image\/webp;base64,/);
  await expect.poll(() => photo.evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true);
  await project.getByRole('button', { name: 'Compartilhar' }).press('Enter');
  await expect(page.getByText('Referência para compartilhar: Projeto Atlas · AT-041.', { exact: true })).toBeVisible();

  const editor = page.getByRole('group', { name: 'Edição do comunicado' });
  await editor.getByRole('button', { name: 'Publicar' }).press('Enter');
  await expect(page.locator('#navbar-published')).toBeVisible();
  await editor.getByRole('button', { name: 'Prévia' }).press('Enter');
  await expect(page.locator('#navbar-draft')).toBeVisible();
  await expect(page.locator('#navbar-published')).toBeHidden();
  const brand = page.locator('#exemplo-marca, [aria-labelledby="exemplo-marca"]');
  await expect(brand.locator('.nexus-workspace-brand')).toHaveText(['Central de serviços', 'Unidade Sul']);
  await expect(brand.getByText('Atendimento · Triagem', { exact: true })).toBeVisible();

  const sideTrigger = page.getByRole('button', { name: 'Abrir navegação lateral' });
  await sideTrigger.press('Enter');
  const sideNav = page.getByRole('dialog', { name: 'Navegação da unidade' });
  for (const label of ['Visão geral', 'Projetos', 'Agenda', 'Arquivos', 'Faturas']) {
    const link = sideNav.getByRole('link', { name: label, exact: true });
    await link.press('Enter');
    await expect(link).toHaveAttribute('aria-current', 'location');
    await expect(sideNav.locator('[data-workspace-view]:visible')).toBeFocused();
  }
  await page.keyboard.press('Escape');
  await expect(sideTrigger).toBeFocused();

  const batch = page.getByRole('group', { name: 'Ações em lote' });
  const [protocols] = await Promise.all([page.waitForEvent('download'), batch.getByRole('button', { name: 'Baixar' }).press('Enter')]);
  assert.equal(protocols.suggestedFilename(), 'protocolos.csv');
  assert.equal(await readFile(await protocols.path(), 'utf8'), 'protocolo\nNX-248\nNX-251\n');
  for (const [action, text] of [
    ['Limpar seleção', 'Seleção limpa.'],
    ['Mover', 'Itens movidos para triagem na demonstração.'],
    ['Excluir', 'Itens excluídos na demonstração.'],
  ]) {
    await batch.getByRole('button', { name: action, exact: true }).press('Enter');
    const selection = batch.getByText('Nenhum item selecionado', { exact: true });
    await expect(selection).toBeFocused();
    await expect(batch.locator('button:disabled')).toHaveCount(4);
    await expect(page.getByText(text, { exact: true })).toBeVisible();
    if (action !== 'Excluir') await page.reload();
  }
  await audit(page);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
}

async function checkListGroups(page, audit) {
  const example = id => page.locator('section#exemplo-' + id + ', section[aria-labelledby="exemplo-' + id + '"]');
  await expect(example('basica').getByRole('listitem')).toHaveText(['Relatório de atendimento.pdf', 'Anexos do protocolo.zip', 'Checklist de conferência.csv']);
  await expect(example('sem-borda').locator('.list-group-flush li')).toHaveText(['Receber solicitação', 'Verificar dados', 'Encaminhar para a equipe']);
  await expect(example('numerada').locator('ol li')).toHaveText(['Confirmar o solicitante', 'Consultar o histórico', 'Registrar a decisão']);
  await expect(example('pessoas').getByRole('listitem')).toHaveCount(3);
  await expect(example('pessoas').locator('strong')).toHaveText(['Camila Rocha', 'Marcos Torres', 'Renata Silva']);
  await expect(example('pessoas').locator('small')).toHaveText(['Disponível', 'Em atendimento', 'Fora do turno']);
  await expect(example('contagens').getByRole('listitem')).toHaveText(['Abertos 8', 'Em triagem 3', 'Resolvidos 12']);

  const details = page.locator('#list-record-details');
  const record = page.getByRole('link', { name: 'Detalhes do protocolo' });
  await expect(details).toBeHidden();
  await expect(record).not.toHaveAttribute('aria-current');
  await record.press('Enter');
  await expect(details).toBeFocused();
  await expect(record).toHaveAttribute('aria-current', 'location');
  await page.getByRole('button', { name: 'Marcar para revisão' }).press('Enter');
  await expect(example('acoes').getByRole('status')).toHaveText('Protocolo marcado para revisão.');

  const multiple = page.getByRole('group', { name: 'Selecione as filas' });
  await expect(multiple.getByRole('status')).toHaveText('Nenhuma seleção.');
  for (const label of ['Triagem', 'Infraestrutura', 'Financeiro']) {
    await multiple.getByRole('checkbox', { name: label, exact: true }).press('Space');
  }
  await expect(multiple.getByRole('status')).toHaveText('Selecionado: Triagem, Infraestrutura, Financeiro.');
  await multiple.getByRole('checkbox', { name: 'Infraestrutura' }).press('Space');
  await expect(multiple.getByRole('status')).toHaveText('Selecionado: Triagem, Financeiro.');
  const single = page.getByRole('group', { name: 'Selecione uma fila' });
  const first = single.getByRole('radio', { name: 'Abertos' });
  await expect(first).toBeChecked();
  await first.press('ArrowDown');
  await expect(single.getByRole('radio', { name: 'Em análise' })).toBeChecked();
  await page.keyboard.press('ArrowDown');
  await expect(single.getByRole('radio', { name: 'Concluídos' })).toBeChecked();
  await expect(single.getByRole('status')).toHaveText('Selecionado: Concluídos.');
  await expect(first).not.toBeChecked();

  await page.getByRole('tab', { name: 'Resumo', exact: true }).focus();
  await expect(page.getByRole('tabpanel', { name: 'Resumo', exact: true })).toBeVisible();
  for (const label of ['Equipe', 'Orçamento']) {
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('tab', { name: label, exact: true })).toBeFocused();
    await expect(page.getByRole('tabpanel', { name: label, exact: true })).toBeVisible();
  }

  const viewport = page.viewportSize();
  const horizontal = example('horizontal').getByRole('list');
  await page.setViewportSize({ width: 575, height: viewport.height });
  await expect(horizontal).toHaveCSS('flex-direction', 'column');
  await page.setViewportSize({ width: 576, height: viewport.height });
  await expect(horizontal).toHaveCSS('flex-direction', 'row');
  await page.setViewportSize(viewport);
  await audit(page);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
}

async function checkModalDialogs(page, audit) {
  const launcher = page.getByRole('button', { name: 'Abrir revisão do lote' });
  await launcher.focus();
  await page.keyboard.press('Enter');
  const modal = page.getByRole('dialog', { name: 'Revisar lote de solicitações' });
  await expect(modal.getByRole('button', { name: 'Cancelar' })).toBeFocused();
  await audit(page);
  await page.keyboard.press('Escape');
  await expect(modal).toBeHidden();
  await expect(launcher).toBeFocused();
  await launcher.click();
  await modal.getByRole('button', { name: 'Confirmar revisão' }).click();
  await expect(page.getByText('Revisão confirmada nesta demonstração.', { exact: true })).toBeVisible();
  const widths = [];
  for (const label of ['Pequeno', 'Padrão', 'Grande', 'Extragrande']) {
    await page.getByRole('button', { name: label, exact: true }).click();
    const sized = page.getByRole('dialog', { name: 'Encaminhar solicitação' });
    await expect(sized).toBeVisible();
    widths.push((await sized.boundingBox()).width);
    await sized.getByRole('button', { name: 'Fechar diálogo' }).click();
  }
  if (page.viewportSize().width >= 1024) {
    assert.ok(widths.every((width, index) => index === 0 || width > widths[index - 1]));
  } else {
    assert.ok(widths.every(width => width < page.viewportSize().width));
  }
  await page.getByRole('button', { name: 'Tela inteira', exact: true }).click();
  const fullscreen = page.getByRole('dialog', { name: 'Encaminhar solicitação' });
  assert.equal((await fullscreen.boundingBox()).width, page.viewportSize().width);
  assert.equal((await fullscreen.boundingBox()).height, page.viewportSize().height);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Abrir diálogo centralizado' }).click();
  const centered = await page.getByRole('dialog', { name: 'Revisar agendamento' }).boundingBox();
  assert.ok(Math.abs(centered.y * 2 + centered.height - page.viewportSize().height) <= 1);
  await page.keyboard.press('Escape');
  const scrollLauncher = page.getByRole('button', { name: 'Abrir conferência de registros' });
  await scrollLauncher.click();
  const root = page.locator('html');
  await expect(root).toHaveCSS('overflow-y', 'hidden');
  const backgroundScroll = await page.evaluate(() => window.scrollY);
  const recordScroll = page.getByRole('region', { name: 'Registros para conferência' });
  await recordScroll.focus();
  await page.keyboard.press('End');
  await expect.poll(() => recordScroll.evaluate(element => element.scrollTop)).toBeGreaterThan(0);
  await page.mouse.move(3, 3);
  await page.mouse.wheel(0, 250);
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  assert.equal(await page.evaluate(() => window.scrollY), backgroundScroll);
  await page.keyboard.press('Escape');
  await expect(scrollLauncher).toBeFocused();
  await expect(root).not.toHaveCSS('overflow-y', 'hidden');
  await page.getByRole('button', { name: 'Abrir diálogo com fundo estático' }).click();
  const fixed = page.getByRole('dialog', { name: 'Confirmar fechamento do lote' });
  await page.mouse.click(5, 5);
  await page.keyboard.press('Escape');
  await expect(fixed).toBeVisible();
  await audit(page);
  await fixed.getByRole('button', { name: 'Cancelar' }).click();
  await expect(fixed).toBeHidden();
  await page.getByRole('button', { name: 'Novo projeto' }).click();
  const create = page.getByRole('dialog', { name: 'Criar projeto' });
  await create.getByRole('button', { name: 'Criar projeto' }).click();
  await expect(create).toBeVisible();
  await create.getByLabel('Nome do projeto').fill('   ');
  await create.getByRole('button', { name: 'Criar projeto' }).click();
  await expect(create).toBeVisible();
  await create.getByLabel('Nome do projeto').fill('Triagem interna');
  await create.getByRole('button', { name: 'Criar projeto' }).click();
  await expect(page.getByText('Projeto criado: Triagem interna.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Excluir rascunho', exact: true }).click();
  await page.getByRole('button', { name: 'Confirmar exclusão' }).click();
  await expect(page.locator('[data-dialog-record]')).toBeHidden();
  const recover = page.getByRole('button', { name: 'Restaurar rascunho' });
  await expect(recover).toBeFocused();
  await recover.click();
  await expect(page.getByRole('button', { name: 'Excluir rascunho', exact: true })).toBeFocused();
  await page.getByRole('button', { name: 'Compartilhar relatório', exact: true }).click();
  await page.getByLabel('Permissão').selectOption('Edição');
  await page.getByRole('button', { name: 'Registrar convite' }).click();
  await expect(page.getByText('Convite registrado com a permissão: Edição.', { exact: true })).toBeVisible();
}

try {
  browser = await chromium.launch({ executablePath: process.env.BENCHMARK_CHROMIUM });
  const context = await browser.newContext({
    colorScheme: 'light',
    permissions: ['clipboard-read', 'clipboard-write'],
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  page.setDefaultTimeout(10_000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (!response.ok()) errors.push(response.status() + ' ' + response.url());
  });
  const open = path => page.goto(origin + path + ((path.startsWith('/catalogo/relatorios/comercio/') || path.startsWith('/catalogo/aplicacoes/')) && !path.includes('?') ? '?exemplos=1' : ''));

  async function audit(target = page) {
    await target.addScriptTag({ content: axe.source });
    const result = await target.evaluate(() => window.axe.run({
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'] },
    }));
    assert.deepEqual(result.violations.map(item => ({
      rule: item.id, targets: item.nodes.map(node => [node.target, node.failureSummary]),
    })), [], 'Acessibilidade em ' + target.url());
  }

  async function checkCanvas(theme) {
    const styles = await page.locator('body').evaluate(body => {
      const { backgroundColor, color, fontFamily, fontSize, lineHeight } = getComputedStyle(body);
      return { backgroundColor, color, fontFamily, fontSize, lineHeight };
    });
    const color = rules['canvas-text'].expected[theme];
    const type = rules['body-type'].expected;
    assert.equal(styles.backgroundColor, rgb(color.background));
    assert.equal(styles.color, rgb(color.color));
    assert.ok(styles.fontFamily.includes(type.family));
    assert.equal(parseFloat(styles.fontSize), type.sizeCssPx);
    assert.equal(parseFloat(styles.lineHeight), type.lineHeightCssPx);
  }

  await open('/');
  await expect(page.getByRole('heading', { name: 'Catálogo de interface' })).toBeVisible();
  await expect(page.locator('#catalog-nav a[href^="/catalogo/"]')).toHaveCount(132);
  await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'dark');
  await checkCanvas('dark');
  await checkPrototypeRail(page);
  await page.getByRole('button', { name: 'Alternar tema' }).click();
  await checkCanvas('light');
  const primaryRule = rules['primary-action'];
  const primary = page.locator('.intro .btn-primary');
  await expect(primary).toHaveCSS('background-color', rgb(primaryRule.expected.background));
  assert.ok((await primary.boundingBox()).height >= primaryRule.expected.minHeightCssPx - primaryRule.toleranceCssPx);
  await primary.hover();
  await expect(primary).toHaveCSS('background-color', rgb(primaryRule.expected.hoverBackground));
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.evaluate(() => [...document.fonts].some(face =>
    face.family.includes('Urbanist') && face.status === 'loaded')), true);
  await audit();
  await page.keyboard.press('/');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  const searchLauncher = page.getByRole('button', { name: 'Buscar no catálogo' }).first();
  await searchLauncher.focus();
  await page.keyboard.press('Control+k');
  await expect(page.locator('#sidebar-search')).toBeFocused();
  await page.keyboard.press('Escape');
  await searchLauncher.click();
  const searchBox = page.getByRole('searchbox');
  await expect(searchBox).toBeFocused();
  const duringTyping = await searchBox.evaluate(input => {
    input.value = 'diálogos em contexto';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    return {
      result: document.querySelector('#search-results a')?.textContent,
      status: document.querySelector('#search-status').textContent,
    };
  });
  assert.deepEqual(duringTyping, { result: 'Diálogos em contexto', status: 'Digite para buscar por assunto ou página.' });
  await expect(page.locator('#search-status')).toHaveText('Resultados exibidos: 1');
  await page.keyboard.press('Escape');
  await expect(searchLauncher).toBeFocused();
  await searchLauncher.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('searchbox')).toHaveValue('');
  await page.getByRole('searchbox').fill('caixa de dialogo');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Diálogos modais' })).toBeVisible();
  await page.getByRole('link', { name: 'Ver exemplos e variantes de referência' }).click();
  await expect(page.getByRole('heading', { name: 'Exemplos e variantes de referência' })).toBeVisible();

  await open(routes.buttons);
  await checkPrototypeButtons(page);
  await page.getByText('Testar ações de exemplo', { exact: true }).click();
  await page.getByRole('button', { name: 'Salvar alteração' }).click();
  await expect(page.locator('main [role="status"]').first()).toHaveText('Alteração salva.');
  await expect(page.getByRole('button', { name: 'Indisponível' })).toBeDisabled();
  const buttonSource = page.locator('#exemplo-solidos .component-source');
  await buttonSource.locator('summary').press('Enter');
  await buttonSource.getByRole('button', { name: 'Copiar trecho HTML' }).click();
  await expect(buttonSource.getByRole('status')).toHaveText('Trecho HTML copiado.');
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /<button/);
  await audit();
  await page.getByRole('link', { name: 'Ver exemplos e variantes de referência' }).click();
  await expect(page.getByRole('heading', { name: 'Exemplos e variantes de referência' })).toBeVisible();
  await page.getByRole('link', { name: 'Voltar à amostra navegável' }).click();
  await expect(page.getByRole('heading', { name: 'Sólidos' })).toBeVisible();
  await checkButtons(page);
  await open(hints.route);
  await checkHints(page, audit);
  await audit();
  await open(tipografia.route);
  await checkTypography(page);
  const typeSource = page.locator('#exemplo-codigo .component-source');
  await typeSource.locator('summary').press('Enter');
  await typeSource.getByRole('button', { name: 'Copiar trecho HTML' }).click();
  await expect(typeSource.getByRole('status')).toHaveText('Trecho HTML copiado.');
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /<pre tabindex="0"/);
  await audit();

  await open(routes.form);
  await page.getByRole('button', { name: 'Enviar solicitação' }).click();
  await expect(page.getByLabel('Nome completo')).toHaveAttribute('aria-invalid', 'true');
  await page.getByLabel('Nome completo').fill('Maria Silva');
  await page.getByLabel('E-mail corporativo').fill('maria@example.com');
  await page.getByLabel('Equipe').selectOption('Operações');
  await page.getByRole('button', { name: 'Enviar solicitação' }).click();
  await expect(page.getByText('Solicitação registrada nesta demonstração.')).toBeVisible();
  await audit();

  await open(routes.table);
  const requestsTable = page.locator('section[aria-labelledby=table-heading]');
  await requestsTable.getByRole('button', { name: 'Próxima' }).click();
  await expect(requestsTable.getByText('5–8 de 8 solicitações')).toBeVisible();
  await requestsTable.getByRole('button', { name: 'Anterior' }).click();
  await requestsTable.getByRole('button', { name: 'Assunto' }).click();
  await expect(requestsTable.locator('th[aria-sort]')).toHaveText(/Assunto/);
  await requestsTable.getByLabel('Buscar solicitação').fill('permissao');
  await expect(requestsTable.getByText('Permissão de edição')).toBeVisible();
  await requestsTable.getByLabel('Status', { exact: true }).selectOption('Concluída');
  await expect(requestsTable.getByText('Nenhuma solicitação encontrada.')).toBeVisible();
  await requestsTable.getByLabel('Status', { exact: true }).selectOption('');
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    requestsTable.getByRole('button', { name: 'Exportar CSV' }).click(),
  ]);
  assert.equal(download.suggestedFilename(), 'solicitacoes-nexus.csv');
  assert.match(await readFile(await download.path(), 'utf8'), /NX-202,Permissão de edição/);
  await audit();

  await open(routes.dashboard + "?exemplos=1");
  await checkPrototypeDashboard(page);
  await expect(page.locator('#chart li')).toHaveCount(7);
  await page.getByLabel('Período', { exact: true }).selectOption('month');
  await expect(page.locator('#chart li')).toHaveCount(4);
  await audit();

  await open(alertas.route);
  await checkAlerts(page, audit);

  await open(dialogos.route);
  await checkModalDialogs(page, audit);
  await page.getByRole('link', { name: 'Ver exemplos e variantes de referência' }).click();
  await page.getByRole('link', { name: 'Abrir demonstração' }).last().click();
  await expect(page).toHaveURL(/#exemplo-contexto$/);
  await expect(page.locator('#exemplo-contexto h2')).toBeFocused();

  await open(abas.route);
  await checkTabs(page);
  const code = page.locator('#exemplo-abas details');
  await code.locator('summary').click();
  await code.getByRole('button', { name: 'Copiar trecho HTML' }).click();
  await expect(code.getByRole('status')).toHaveText('Trecho HTML copiado.');
  await audit();

  await open(sanfona.route);
  await checkAccordion(page, audit);

  await open(disclosures.route);
  await checkDisclosures(page, audit);

  await open(etiquetas.route);
  await checkBadges(page, audit);

  await open(notices.route);
  await checkNotices(page, audit);

  await open(menus.route);
  await checkMenus(page, audit);

  await open(drawers.route);
  await checkDrawers(page, audit);

  await open(pagination.route);
  await checkPagination(page, audit);

  await open(navbar.route);
  await checkNavbar(page, audit);

  await open(lists.route);
  await checkListGroups(page, audit);

  await open(loading.route);
  await checkInterruptedAction(page, 'loading', 'mountLoading', '[data-nexus-loading]');
  await checkLoading(page, audit);

  await open(carrossel.route);
  await checkCarouselVariants(page, audit);
  await checkCarouselMountWithFocus(page);
  const source = page.locator('#exemplo-legendas details.component-source');
  await source.locator('summary').press('Enter');
  await source.getByRole('button', { name: 'Copiar trecho HTML' }).click();
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /data-nexus-carousel/);
  await page.getByRole('link', { name: 'Ver exemplos e variantes de referência' }).click();
  await expect(page.getByText('5 exemplos e 16 variantes.')).toBeVisible();
  await page.getByRole('link', { name: 'Abrir demonstração' }).first().click();
  await expect(page).toHaveURL(/#exemplo-legendas$/);
  await expect(page.locator('#exemplo-legendas h2')).toBeFocused();
  await audit();
  await page.emulateMedia({ reducedMotion: 'reduce' });

  await open(rodape.route);
  await checkFooterVariants(page, audit);

  await open(progresso.route);
  await checkInterruptedAction(page, 'presentation', 'mountPresentation', '[data-nexus-progress="export"]');
  await checkProgress(page);
  await page.getByRole('button', { name: 'Exportar relatório' }).press('Enter');
  await expect(page.locator('[data-progress-active] .progress-bar')).toHaveCSS('animation-name', 'none');
  await audit();
  await page.emulateMedia({ reducedMotion: 'no-preference' });

  await open(avatares.route);
  await checkAvatars(page);
  await audit();
  await open(blocking.route);
  await checkBlocking(page, audit);
  await open(movement.route);
  await checkMovement(page, true);
  await audit();

  await open(mediaPlayer.route);
  const range = await page.request.get(origin + '/assets/revisao-operacional.webm', { headers: { Range: 'bytes=0-63' } });
  assert.equal(range.status(), 206);
  assert.match(range.headers()['content-range'], /^bytes 0-63\/\d+$/);
  assert.equal((await range.body()).length, 64);
  await checkVideo(page);
  await audit();
  await open(scrolling.route);
  await checkScrolling(page);
  await audit();
  await open(starRating.route);
  await checkRating(page);
  await audit();

  for (const family of prototypeFamilies) {
    await open(family.route);
    await checkPrototypePage(page, family);
    await audit();
  }

  downloadsDirectory = await mkdtemp(join(tmpdir(), 'nexus-exemplos-'));
  const standalone = await browser.newContext({ offline: true, serviceWorkers: 'block' });
  const artifacts = new Map();
  function downloadUrl(filename) {
    return offlineDownloads ? downloadOrigin + '/' + filename : pathToFileURL(join(downloadsDirectory, filename)).href;
  }
  if (offlineDownloads) {
    await standalone.route('**/*', async route => {
      const request = route.request();
      const url = new URL(request.url());
      const path = url.origin === downloadOrigin && artifacts.get(url.pathname);
      if (!path || request.method() !== 'GET' || !request.isNavigationRequest()) {
        await route.abort('blockedbyclient');
        return;
      }
      await route.fulfill({ path, contentType: 'text/html; charset=utf-8' });
    });
  }
  try {
    for (const family of downloadableFamilies) {
      await open(family.route + (dashboardFamilies.includes(family) || family === indicatorDashboard ? "?exemplos=1" : ""));
      const [artifact] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('link', { name: 'Baixar exemplos em HTML' }).click(),
      ]);
      const filename = 'nexus-' + family.id + '.html';
      assert.equal(artifact.suggestedFilename(), filename);
      const file = join(downloadsDirectory, filename);
      await artifact.saveAs(file);
      artifacts.set('/' + filename, file);
      const consumer = await standalone.newPage();
      consumer.setDefaultTimeout(10_000);
      await consumer.goto(downloadUrl(filename));
      await expect(consumer.getByRole('heading', { name: family.title, level: 1, exact: true })).toBeVisible();
      if (family === alertas) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        await checkAlerts(consumer, audit);
      } else if (family === dialogos) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        await checkModalDialogs(consumer, audit);
      } else if (family === abas) {
        await consumer.setViewportSize({ width: 430, height: 500 });
        await checkTabs(consumer);
        await audit(consumer);
      } else if (family === sanfona) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        await checkAccordion(consumer, audit);
      } else if (family === disclosures) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        await checkDisclosures(consumer, audit);
      } else if (family === etiquetas) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        await checkBadges(consumer, audit);
      } else if (family === notices) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        await checkNotices(consumer, audit);
      } else if (family === menus) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        await checkMenus(consumer, audit);
      } else if (family === drawers) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        await checkDrawers(consumer, audit);
      } else if (family === pagination) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        await checkPagination(consumer, audit);
      } else if (family === navbar) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        await checkNavbar(consumer, audit);
      } else if (family === lists) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        await checkListGroups(consumer, audit);
      } else if (family === loading) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        await consumer.clock.install();
        await checkLoading(consumer, audit);
      }
      if (family === carrossel) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        await consumer.clock.install();
        await checkCarouselVariants(consumer, audit);
      } else if (family === rodape) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        await checkFooterVariants(consumer, audit);
      } else if (family === progresso) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        await checkProgress(consumer);
        await audit(consumer);
      }
      if (interfaceFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        if (family === botoes) await checkButtons(consumer);
        if (family === hints) await checkHints(consumer, audit);
        if (family === tipografia) await checkTypography(consumer);
        await audit(consumer);
      }
      if (interactionFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        if (family === avatares) await checkAvatars(consumer, true);
        if (family === blocking) await checkBlocking(consumer, audit);
        if (family === movement) await checkMovement(consumer);
        await audit(consumer);
      }
      if (widgetFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 500 });
        if (family === mediaPlayer) await checkVideo(consumer, true);
        if (family === scrolling) await checkScrolling(consumer);
        if (family === starRating) await checkRating(consumer);
        await audit(consumer);
      }
      if (advancedTableFamilies.includes(family)) await checkAdvancedTable(consumer, family);
      if (invoiceAuthFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkInvoiceAuth(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (authRecoveryFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkAuthRecovery(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (finalPanelFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkFinalPanels(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (contextPanelFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkContextPanels(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (checkoutListingFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkCheckoutListing(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (invoiceFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkInvoices(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (helpPricingFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkHelpPricing(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (serviceStateFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkServiceStates(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (articleFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkArticles(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (personalWorkflowFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkPersonalWorkflows(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (personalSettingsFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkPersonalSettings(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (personalProfileFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkPersonalProfile(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (communityFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkCommunity(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (userSettingsFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkUserSettings(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (accountFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkAccountExamples(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (planningFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkPlanningExamples(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (applicationFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkApplicationExamples(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (sellerMailFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkSellerMailExamples(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (transactionFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkTransactionExamples(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (recordFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkRecordExamples(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (commerceFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkCommerceExamples(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (dashboardFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkDashboardExamples(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (family === maps) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkMaps(consumer);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320);
      }
      if (advancedChartFamilies.includes(family)) {
        await consumer.setViewportSize({ width: 320, height: 900 });
        await checkAdvancedCharts(consumer, family);
        assert.equal(await consumer.evaluate(() => document.documentElement.scrollWidth), 320, family.id);
      }
      if (chartFamilies.includes(family)) await checkChartExamples(consumer, family);
      if (tableFamilies.includes(family)) await checkTableExamples(consumer, family);
      if (stepFamilies.includes(family)) await checkFormSteps(consumer, family);
      if (layoutFamilies.includes(family)) await checkFormLayouts(consumer, family);
      if (workflowFamilies.includes(family)) await checkFormWorkflows(consumer, family);
      if (extrasFamilies.includes(family)) await checkFieldExtras(consumer, family);
      if (selectionFamilies.includes(family)) await checkSelectionComponents(consumer, family);
      if (controlsFamilies.includes(family)) await checkNewControls(consumer, family);
      if (utilityFamilies.includes(family)) await checkUtilities(consumer, family);
      if (guidedFamilies.includes(family)) await checkGuidedInteractions(consumer, family);
      if (sequenceFamilies.includes(family)) await checkSequences(consumer, family, () => audit(consumer));
      if (prototypeFamilies.includes(family)) await checkPrototypePage(consumer, family);
      await consumer.close();
    }
    const linked = await standalone.newPage();
    await linked.goto(downloadUrl('nexus-' + accountPage.id + '.html'));
    if (offlineDownloads) {
      assert.equal(await linked.evaluate(() => navigator.onLine), false);
      assert.equal(await linked.evaluate(async () => {
        try {
          await fetch('/assets/bootstrap.css');
          return false;
        } catch {
          return true;
        }
      }), true, 'O consumidor offline deve carregar somente os downloads conhecidos.');
    }
    await linked.getByRole('link', { name: 'Voltar à lista de usuários' }).press('Enter');
    await expect(linked.getByRole('heading', { name: membersPage.title, level: 1, exact: true })).toBeVisible();
    console.log(`${artifacts.size} HTMLs baixados e verificados com rede desligada (${offlineDownloads ? 'respostas locais' : 'file:'}).`);
  } finally {
    await standalone.close();
  }

  await open(routes.appearance);
  await page.getByLabel('Tema', { exact: true }).selectOption('dark');
  await page.getByLabel('Direção de leitura', { exact: true }).selectOption('rtl');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'dark');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('#bootstrap-sheet')).toHaveAttribute('href', '/assets/bootstrap.rtl.css');
  await audit();
  await open(abas.route);
  await checkTabs(page, true);
  await open(notices.route);
  await page.getByRole('button', { name: 'Topo no início', exact: true }).click();
  const rtlNotice = await page.locator('[data-position="top-start"]').boundingBox();
  assert.ok(Math.abs(page.viewportSize().width - rtlNotice.x - rtlNotice.width - 16) < 1);
  await audit();
  await page.setViewportSize({ width: 320, height: 780 });
  for (const family of presentation) {
    await open(family.route);
    if (family === carrossel) await checkCarousel(page, true);
    if (family === rodape) {
      const editor = page.getByRole('region', { name: 'Área de edição do projeto' });
      const footer = editor.locator('footer');
      await editor.evaluate(el => { el.scrollTop = 0; });
      const [scrollBounds, actions] = await Promise.all([editor.boundingBox(), footer.boundingBox()]);
      assert.ok(actions.y + actions.height <= scrollBounds.y + scrollBounds.height + 1);
      await page.getByLabel('Notas da revisão').focus();
      await expect(page.getByLabel('Notas da revisão')).toBeInViewport();
      await checkFooter(page);
    }
    if (family === progresso) await checkProgress(page);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= 320), family.route);
    await audit();
  }
  for (const family of interfaceFamilies) {
    await open(family.route);
    if (family === hints) await checkHints(page, audit);
    if (family === tipografia) await checkTypography(page);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
  }
  for (const family of interactionFamilies) {
    await open(family.route);
    if (family === avatares) await checkAvatars(page);
    if (family === blocking) await checkBlocking(page);
    if (family === movement) await checkMovement(page);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
  }
  for (const family of widgetFamilies) {
    await open(family.route);
    if (family === mediaPlayer) await checkVideo(page);
    if (family === scrolling) await checkScrolling(page, true);
    if (family === starRating) await checkRating(page);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
  }
  for (const family of sequenceFamilies) {
    await open(family.route);
    await checkSequences(page, family, audit);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await audit();
  }
  for (const family of guidedFamilies) {
    await open(family.route);
    await checkGuidedInteractions(page, family, audit);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await audit();
  }
  for (const family of utilityFamilies) {
    await open(family.route);
    await checkUtilities(page, family, audit);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await audit();
  }
  for (const family of controlsFamilies) {
    await open(family.route);
    await checkNewControls(page, family, audit);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await audit();
  }
  for (const family of selectionFamilies) {
    await open(family.route);
    await checkSelectionComponents(page, family, audit);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await audit();
  }
  for (const family of extrasFamilies) {
    await open(family.route);
    await checkFieldExtras(page, family, audit);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await audit();
  }
  for (const family of workflowFamilies) {
    await open(family.route);
    await checkFormWorkflows(page, family, audit);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await audit();
  }
  for (const family of layoutFamilies) {
    await open(family.route);
    await checkFormLayouts(page, family, audit);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await audit();
  }
  for (const family of stepFamilies) {
    await open(family.route);
    await checkFormSteps(page, family, audit);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await audit();
  }
  for (const family of tableFamilies) {
    await open(family.route);
    await checkTableExamples(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await audit();
  }
  for (const family of advancedTableFamilies) {
    await open(family.route);
    await checkAdvancedTable(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of chartFamilies) {
    await open(family.route);
    await checkChartExamples(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of advancedChartFamilies) {
    await open(family.route);
    await checkAdvancedCharts(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  await open(maps.route);
  await checkMaps(page);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
  await page.evaluate(() => window.scrollTo(0, 0));
  await audit();
  for (const family of dashboardFamilies) {
    await open(family.route + "?exemplos=1");
    await checkDashboardExamples(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of commerceFamilies) {
    await open(family.route + (family === indicatorDashboard ? "?exemplos=1" : ""));
    await checkCommerceExamples(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of recordFamilies) {
    await open(family.route);
    await checkRecordExamples(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of transactionFamilies) {
    await open(family.route);
    await checkTransactionExamples(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of sellerMailFamilies) {
    await open(family.route);
    await checkSellerMailExamples(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of applicationFamilies) {
    await open(family.route);
    await checkApplicationExamples(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of planningFamilies) {
    await open(family.route);
    await checkPlanningExamples(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of accountFamilies) {
    await open(family.route);
    await checkAccountExamples(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of invoiceAuthFamilies) {
    await open(family.route);
    await checkInvoiceAuth(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of authRecoveryFamilies) {
    await open(family.route);
    await checkAuthRecovery(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of finalPanelFamilies) {
    await open(family.route);
    await checkFinalPanels(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of contextPanelFamilies) {
    await open(family.route);
    await checkContextPanels(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of checkoutListingFamilies) {
    await open(family.route);
    await checkCheckoutListing(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of invoiceFamilies) {
    await open(family.route);
    await checkInvoices(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of helpPricingFamilies) {
    await open(family.route);
    await checkHelpPricing(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of serviceStateFamilies) {
    await open(family.route);
    await checkServiceStates(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of articleFamilies) {
    await open(family.route);
    await checkArticles(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of personalWorkflowFamilies) {
    await open(family.route);
    await checkPersonalWorkflows(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of personalSettingsFamilies) {
    await open(family.route);
    await checkPersonalSettings(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of personalProfileFamilies) {
    await open(family.route);
    await checkPersonalProfile(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of communityFamilies) {
    await open(family.route);
    await checkCommunity(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  for (const family of userSettingsFamilies) {
    await open(family.route);
    await checkUserSettings(page, family);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, family.route);
    await page.evaluate(() => window.scrollTo(0, 0));
    await audit();
  }
  await open('/andamento');
  const release = page.getByRole('region', { name: 'Última entrega' });
  await expect(release.getByRole('link', { name: 'Modelos e fluxos' })).toHaveAttribute('href', '/fluxos');
  await expect(release).toContainText(/\d+ exemplos e \d+ variantes vinculados/);
  await expect(release.getByRole('link', { name: 'Integração e release 0.2.0' })).toHaveAttribute('href', /docs\/release\.md$/);
  await expect(page.getByRole('heading', { name: 'Andamento do projeto' })).toBeVisible();
  await expect(page.getByRole('progressbar', { name: 'Rotas com exemplos vinculados' })).toHaveAttribute('max', '132');
  await expect(page.getByRole('progressbar', { name: 'Variantes vinculadas' })).toHaveAttribute('max', '3681');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
  await audit();
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(routes.appearance);
  await page.getByLabel('Direção de leitura', { exact: true }).selectOption('ltr');
  for (const path of ['/', '/andamento', routes.form, routes.table, routes.dashboard, ...componentRoutes]) {
    await open(path);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'dark');
    if (path === '/') await checkCanvas('dark');
    if (path === alertas.route) await page.getByRole('button', { name: 'Validar contato' }).click();
    if (path === menus.route) await page.getByRole('button', { name: 'Ações do registro', exact: true }).click();
    if (path === drawers.route) await page.getByRole('button', { name: 'Abrir filtros da fila' }).click();
    await audit();
  }

  for (const width of [320, 375, 390, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of new Set(['/', ...Object.values(routes), ...componentRoutes])) {
      await open(path);
      await expect(page.locator('h1')).toBeVisible();
      assert.equal(await page.evaluate(() =>
        document.documentElement.scrollWidth <= document.documentElement.clientWidth), true, width + ' ' + path);
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await open(routes.appearance);
  await page.getByRole('button', { name: 'Restaurar padrões' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-bs-theme', 'dark');
  await page.getByRole('button', { name: 'Explorar catálogo' }).click();
  await expect(page.getByRole('navigation', { name: 'Todas as páginas' })).toBeVisible();
  const interfaceMenu = page.locator('.rail-branch').filter({ has: page.locator('summary', { hasText: 'Interface' }) });
  if (!await interfaceMenu.evaluate(menu => menu.open)) await interfaceMenu.locator('summary').click();
  await page.getByRole('link', { name: 'Botões', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Botões' })).toBeVisible();
  assert.deepEqual(errors, []);
  console.log('Fluxos, exemplos offline, axe em claro e escuro, RTL e oito larguras verificados no Chromium.');
  if (process.env.NEXUS_TEST_FIREFOX === '1') {
    firefoxBrowser = await firefox.launch();
    const fox = await firefoxBrowser.newPage({ colorScheme: 'dark', viewport: { width: 390, height: 844 } });
    await fox.goto(origin + alertas.route);
    await fox.getByRole('button', { name: 'Dispensar aviso: Prazo próximo' }).click();
    await expect(fox.getByRole('button', { name: 'Restaurar aviso: Prazo próximo' })).toBeFocused();
    await audit(fox);
    await fox.goto(origin + dialogos.route);
    await fox.getByRole('button', { name: 'Abrir revisão do lote' }).focus();
    await fox.keyboard.press('Enter');
    await expect(fox.getByRole('dialog')).toBeVisible();
    await fox.keyboard.press('Escape');
    await expect(fox.getByRole('button', { name: 'Abrir revisão do lote' })).toBeFocused();
    await audit(fox);
    await fox.goto(origin + abas.route);
    await fox.getByRole('tab', { name: 'Resumo' }).focus();
    await fox.keyboard.press('ArrowRight');
    await expect(fox.getByRole('tabpanel', { name: 'Produção (3)' })).toBeVisible();
    await audit(fox);
    for (const family of presentation) {
      await fox.goto(origin + family.route);
      if (family === carrossel) await checkCarousel(fox);
      if (family === rodape) await checkFooter(fox);
      if (family === progresso) await checkProgress(fox);
      await audit(fox);
    }
    for (const family of interfaceFamilies) {
      await fox.goto(origin + family.route);
      if (family === botoes) await checkButtons(fox);
      if (family === hints) await checkHints(fox);
      if (family === tipografia) await checkTypography(fox);
      await audit(fox);
    }
    for (const family of interactionFamilies) {
      await fox.goto(origin + family.route);
      if (family === avatares) await checkAvatars(fox);
      if (family === blocking) await checkBlocking(fox);
      if (family === movement) await checkMovement(fox);
      await audit(fox);
    }
    for (const family of widgetFamilies) {
      await fox.goto(origin + family.route);
      if (family === mediaPlayer) await checkVideo(fox);
      if (family === scrolling) await checkScrolling(fox);
      if (family === starRating) await checkRating(fox);
      await audit(fox);
    }
    console.log('Fluxos selecionados, incluindo vídeo, rolagem e avaliações, verificados no Firefox.');

  }
} finally {
  await firefoxBrowser?.close();
  await browser?.close();
  if (downloadsDirectory) await rm(downloadsDirectory, { recursive: true, force: true });
  server.close();
}
