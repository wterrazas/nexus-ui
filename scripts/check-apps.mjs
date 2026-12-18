import { chromium, expect } from '@playwright/test';
import { once } from 'node:events';
import { createProposalServer } from './serve-design-proposal.mjs';
import manifest from '../docs/design/catalog-navigation.json' with { type: 'json' };
const server = createProposalServer().listen(0, '127.0.0.1');
await once(server, 'listening');
const browser = await chromium.launch();
const p = await browser.newPage({
  permissions: ['clipboard-read', 'clipboard-write'],
  viewport: { width: 1440, height: 960 },
});
p.setDefaultTimeout(15000);
p.on('console', (m) => {
  if (m.type() === 'error') console.log(m.text().slice(0, 400));
});
const errors = [];
p.on('pageerror', (e) => {
  errors.push(e.message);
  console.log(e.stack.slice(0, 350));
});
const routes = manifest.entries.filter((x) => x.parent === 'aplicacoes');
expect(routes).toHaveLength(6);
const open = async (i) => {
  await p.goto('http://127.0.0.1:' + server.address().port + routes[i].route);
  await p.locator('.apps header').waitFor();
};
try {
  for (const [i, route] of routes.entries()) {
    await open(i);
    const count = await p.locator('.apps section').count();
    console.log(i, route.label, count);
    expect(count).toBe([3, 3, 2, 2, 7, 2][i]);
    await expect(
      p.locator('.studio[data-nexus-component],.studio section[data-nexus-component]'),
    ).toHaveCount(count + 1);
    if (process.env.APP_CAPTURE) await p.locator('.apps').screenshot({ path: '/tmp/nx' + i + '.jpg' });
    const demo = await browser.newPage();
    demo.on('pageerror', (e) => errors.push(e.message));
    await p.bringToFront();
    await expect(p.locator('.studio-source,[data-portal-only]')).toHaveCount(0);
    const keys = await p
      .locator('.studio section')
      .evaluateAll((nodes) => nodes.map((node) => node.dataset.key));
    for (const [i, key] of ['', ...keys].entries()) {
      const fragment = await p.evaluate(
        async (id) => (await import('/studio-docs.js')).exportComponent(id),
        key,
      );
      expect(fragment.includes('data-portal-only')).toBe(false);
      await demo.setContent(fragment);
      await expect(demo.locator('.apps section')).toHaveCount(i ? 1 : count);
      expect(errors).toEqual([]);
      await p.keyboard.press('Escape');
    }
    await demo.close();
    await p.locator('#quick-theme').click();
    await p.evaluate(() => (document.documentElement.dir = 'rtl'));
    await p.setViewportSize({ width: 360, height: 780 });
    await expect
      .poll(() => p.locator('.apps').evaluate((el) => el.scrollWidth - el.clientWidth))
      .toBeLessThan(2);
    await p.setViewportSize({ width: 1440, height: 960 });
    await p.locator('#quick-theme').click();
    await p.evaluate(() => (document.documentElement.dir = 'ltr'));
  }
  const click = (name) => p.locator('.apps').getByRole('button', { name, exact: true }).first().click();
  const fill = (name, s) =>
    p
      .locator('.apps [name=' + name + ']')
      .last()
      .fill(s);
  const submit = () => p.locator('.apps dialog button.active').click();
  await open(0);
  await expect(p.locator('.history .letter')).toHaveCount(3);
  await click('Recebido, obrigado!');
  await click('Próxima');
  await click('Anterior');
  await expect(p.locator('[name=reply]')).toHaveValue('Recebido, obrigado!');
  await click('Enviar');
  await expect(p.locator('.history .letter')).toHaveCount(4);
  await open(0);
  await click('Não lidos');
  await expect(p.locator('#exemplo-entrada .scroll .tile')).toHaveCount(2);
  await click('Escrever');
  await fill('to', 'teste@example.org');
  await fill('subject', 'Teste');
  await click('Salvar rascunho');
  await click('Editar rascunho');
  await expect(p.locator('[name=to]')).toHaveValue('teste@example.org');
  await submit();
  await expect(p.locator('#exemplo-leitura')).toContainText('Teste');
  await open(1);
  await click('Vídeos');
  await expect(p.locator('.filemanager .file')).toHaveCount(1);
  await click('Aprovado');
  await expect(p.locator('.file .approval')).toHaveText('Aprovado');
  await click('Excluir');
  await expect(p.locator('.filemanager .file')).toHaveCount(0);
  await p.locator('#exemplo-locais button').filter({ hasText: 'Lixeira' }).click();
  await click('Restaurar');
  await p.locator('#exemplo-locais button').filter({ hasText: 'Todos os arquivos' }).click();
  await click('Grade');
  await expect(p.locator('.agrid .file')).toHaveCount(15);
  await click('Restaurar v2');
  await expect(p.locator('#exemplo-detalhes')).toContainText('v2Atual');
  await click('Nova pasta');
  await fill('name', 'Pasta teste');
  await submit();
  await expect(p.locator('#exemplo-lista')).toContainText('Pasta teste');
  await p
    .locator('[name=upload]')
    .setInputFiles({ name: 'teste.pdf', mimeType: 'application/pdf', buffer: Buffer.from('teste') });
  await expect(p.locator('#exemplo-detalhes h2')).toHaveText('teste.pdf');
  await open(2);
  await expect(p.locator('.register .products .tile')).toHaveCount(16);
  await expect(p.locator('.register .products .tile:disabled')).toHaveCount(2);
  await click('Beleza');
  await expect(p.locator('.register .products .tile')).toHaveCount(2);
  await click('Todos');
  await click('Registro do turno');
  await expect(p.locator('.apps dialog')).toContainText('€952,75');
  await p.keyboard.press('Escape');
  await fill('sku', '1054');
  await click('Adicionar');
  await fill('promo', 'STUDIO10');
  await click('Aplicar');
  await expect(p.locator('.checkout .tile')).toHaveText('Cobrar €31,50');
  await click('Suspender');
  await p.locator('#exemplo-venda').getByText('Retomar').last().click();
  await click('Cobrar €31,50');
  await submit();
  await expect(p.locator('.apps dialog')).toContainText('Recibo');
  await open(3);
  await click('Desafixar');
  await expect(p.locator('.pinned')).toHaveCount(0);
  await fill('message', 'Rascunho');
  await p.locator('.chatdesk .tile').filter({ hasText: '#studio' }).click();
  await expect(p.locator('.chatdesk .tools')).toContainText('7 não lidas');
  await p.locator('.chatdesk .tile').filter({ hasText: '#nordic-thread' }).click();
  await expect(p.locator('[name=message]')).toHaveValue('Rascunho');
  await click('Aprovar');
  await expect(p.locator('.stream')).toContainText('Aprovado');
  await fill('message', 'Olá, equipe!');
  await p.locator('[name=message]').press('Enter');
  await expect(p.locator('.stream')).toContainText('Olá, equipe!');
  await open(4);
  await expect(p.locator('.publishing .seven button')).toHaveCount(7);
  await click('Blog');
  await expect(p.locator('.hero')).toContainText('Kaya Ceramics');
  await click('Todos os canais');
  await click('Aprovar');
  await expect(p.locator('#exemplo-aprovacao article')).toHaveCount(1);
  await click('Pedir ajustes');
  await expect(p.locator('#exemplo-agendadas strong')).toHaveText('4');
  await expect(p.locator('#exemplo-rascunhos strong')).toHaveText('3');
  await open(4);
  await click('Publicadas');
  await expect(p.locator('.hero')).toContainText('Alcance');
  await click('+ Nova publicação');
  await fill('title', 'Campanha');
  await click('Salvar rascunho');
  await expect(p.locator('#exemplo-rascunhos strong')).toHaveText('3');
  await open(5);
  const side = await p.locator('#exemplo-filtros').boundingBox();
  const calendar = await p.locator('#exemplo-calendario').boundingBox();
  expect(calendar.y).toBe(side.y);
  expect(calendar.width).toBeGreaterThan(side.width);
  await expect(p.locator('.cal .day')).toHaveCount(42);
  await click('Lista');
  await expect(p.locator('.agendaList')).toBeVisible();
  const filter = p.locator('#exemplo-filtros input').first();
  await filter.uncheck();
  await expect(p.locator('.agendaList .tone0')).toHaveCount(0);
  await filter.check();
  await click('Mês');
  await click('Próximo');
  await click('Hoje');
  await click('Semana');
  await expect(p.locator('.hours')).toContainText('07:00');
  await click('Mês');
  await click('+ Novo evento');
  await fill('title', 'Revisão final');
  await fill('end', '08:00');
  await submit();
  await expect(p.locator('.apps dialog')).toBeVisible();
  await fill('end', '10:00');
  await submit();
  await click('Dia');
  await expect(p.locator('.cal')).toContainText('Revisão final');
  const [file] = await Promise.all([p.waitForEvent('download'), click('Exportar .ics')]);
  expect(file.suggestedFilename()).toBe('agenda.ics');
  await p.goto('http://127.0.0.1:' + server.address().port + '/catalogo/paginas/cadastros/lista');
  const records = p.locator('.clientList tbody tr');
  await expect(records).toHaveCount(10);
  await click('Compacta');
  await expect(p.locator('.clientList table')).toHaveClass('dense');
  await click('Próxima página');
  await expect(p.locator('.pager')).toContainText('11–20 de 36');
  await click('Ativos 14');
  await p.locator('[name=pageSize]').selectOption({ label: '20' });
  await expect(records).toHaveCount(14);
  await click('Todos 36');
  await click('Cliente');
  await expect(records.first()).toContainText('Zenith');
  await p.locator('.clientList input[type=search]').fill('almabakery.com');
  await expect(records).toHaveCount(1);
  await p.getByLabel('Selecionar página').check();
  const [csv] = await Promise.all([p.waitForEvent('download'), click('Exportar seleção')]);
  expect(csv.suggestedFilename()).toBe('clientes.csv');
  await click('Ações de Alma Bakery');
  await click('Editar');
  await fill('name', 'Alma teste');
  await submit();
  await expect(records.first()).toContainText('Alma teste');
  await click('Novo registro');
  await fill('name', 'Novo cliente');
  await fill('site', 'novo.example');
  await submit();
  await expect(p.locator('.clientList')).toContainText('37 empresas');
  await click('Ações de Novo cliente');
  await click('Excluir');
  await click('Excluir');
  await expect(p.locator('.clientList')).toContainText('36 empresas');
  const standalone = await browser.newPage();
  await standalone.setContent(
    await p.evaluate(async () => (await import('/studio-docs.js')).exportComponent('clientes')),
  );
  await expect(standalone.locator('tbody tr')).toHaveCount(10);
  await standalone.close();
  await p.goto('http://127.0.0.1:' + server.address().port + '/catalogo/paginas/cadastros/formulario');
  await expect(p.locator('.clientForm section')).toHaveCount(9);
  await fill('name', 'Cliente Teste');
  await expect(p.locator('.liveCard')).toContainText('Cliente Teste');
  await click('USD');
  await click('Lead');
  await fill('tag', 'VIP');
  await p.locator('[name=tag]').press('Enter');
  await expect(p.locator('.liveCard')).toContainText('VIP');
  await click('Salvar rascunho');
  await click('Cancelar');
  await expect(p.locator('[name=name]')).toHaveValue('Nordic Thread');
  await click('Restaurar rascunho');
  await click('Adicionar contato');
  await expect(p.locator('.progressCard')).toContainText('4 de 5');
  await click('Remover contato 3');
  await click('Salvar');
  await expect(p.locator('#exemplo-historico')).toContainText('Registro atualizado');
  await click('Excluir cliente');
  await click('Excluir');
  await click('Desfazer');
  await p.goto('http://127.0.0.1:' + server.address().port + '/catalogo/paginas/usuarios/lista');
  const members = p.locator('.members tbody tr');
  await expect(members).toHaveCount(10);
  await click('Clientes');
  await expect(members).toHaveCount(4);
  await click('Todos');
  await p.locator('[name=statusFilter]').selectOption('2');
  await expect(members).toHaveCount(3);
  await p.locator('[name=statusFilter]').selectOption('0');
  await click('Próxima página');
  await expect(members).toHaveCount(7);
  await click('Convidar usuário');
  await fill('name', 'Teste Convite');
  await fill('email', 'teste@example.com');
  await click('Convidar');
  await expect(members).toHaveCount(8);
  await p.getByLabel('Selecionar Teste Convite').check();
  await expect(members).toHaveCount(8);
  await click('Ações de Teste Convite');
  await click('Cancelar convite');
  await click('Confirmar');
  await expect(members).toHaveCount(7);
  await p.locator('.members input[type=search]').fill('lena@');
  await expect(members).toHaveCount(1);
  await expect(members).toContainText('Lena Krüger');
  await p.locator('.members input[type=search]').fill('alex@');
  await p.locator('.identity').first().click();
  await expect(p.locator('.account section')).toHaveCount(7);
  await fill('name', 'Alex Teste');
  await p.locator('[name=role][value="1"]').check();
  await click('Selecionados');
  await p.locator('[name=clients]').first().uncheck();
  await click('Salvar');
  await expect(p.locator('.account h1')).toHaveText('Alex Teste');
  await expect(p.locator('.badges')).toContainText('Editor');
  await click('Entradas');
  await expect(p.locator('.accountActivity .accountLine')).toHaveCount(2);
  await click('Suspender');
  await click('Confirmar');
  await expect(p.locator('.badges')).toContainText('Suspenso');
  await click('Excluir usuário');
  await click('Confirmar');
  await click('Desfazer');
  await expect(p.locator('.account h1')).toHaveText('Alex Teste');

  expect(errors).toEqual([]);
} finally {
  await browser.close();
  server.close();
}
