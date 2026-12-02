// Prototyp modu: polecenie /trurl otwiera panel z etapami drogi.
// Napisany wg dokumentacji plugins/mods; NIESPRAWDZONY w działaniu (nazwy kolorów motywu do potwierdzenia w docs).
const PANEL = 'trurl';
const ETAPY = ['Poznaję AI', 'Cel i podział pracy', 'Opis', 'Ocena', 'Odpowiedzialność'];
export function register(on) {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'trurl', description: 'Pokaż etapy drogi' });
    return next(e);
  });
  on('command.run', { command: 'trurl' }, async ($) => {
    await $.ui.open({ id: PANEL, title: 'Droga Trurla', focus: true, closeOnEscape: true });
    return {};
  });
  on('ui.render', { component: 'Pane' }, async ($, e, next) => {
    if (e.requestId !== PANEL) return next(e);
    const { Box, Text } = $.ui.resolve(e);
    return Box({ flexDirection: 'column', children: ETAPY.map((n, i) => Text({ children: [`${i + 1}. ${n}`] })) });
  });
}
