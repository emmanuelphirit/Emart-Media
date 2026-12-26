(function () {
  const { CMS, h, createClass } = window;
  CMS.registerPreviewStyle('../assets/css/styles.css');

  const money = (s) => s.price_type === 'quote' ? 'Custom quote'
    : (s.price_type === 'from' ? 'from ' : '') + 'K' + Number(s.amount || 0).toLocaleString('en-US') + (s.price_type === 'monthly' ? ' per month' : '');
  const preview = (name, render) => CMS.registerPreviewTemplate(name, createClass({
    render() { return render(this.props.entry.get('data').toJS(), this.props); },
  }));
  const image = (props, src, alt) => src ? h('img', { src: String(props.getAsset(src)), alt: alt || '' }) : null;

  preview('services', (data) => h('section', { className: 'section' }, (data.categories || []).filter((c) => c.visible !== false).map((c, i) =>
    h('article', { className: 'division', key: i },
      h('div', { className: 'division-intro' }, h('h3', {}, c.title), h('p', {}, c.note)),
      h('ul', { className: 'service-list' }, (c.services || []).filter((s) => s.visible !== false).map((s, j) =>
        h('li', { className: 'service', key: j },
          h('div', { className: 'service-text' }, h('h4', {}, s.name), h('p', { className: 'service-detail' }, s.detail)),
          h('p', { className: 'price' }, money(s)))))))));

  preview('home', (d) => h('div', {},
    h('section', { className: 'hero' }, h('div', { className: 'hero-main' }, h('h1', {}, d.hero?.heading),
      h('p', { className: 'hero-line' }, d.hero?.line), h('p', {}, d.hero?.text), h('span', { className: 'button button-yellow' }, d.hero?.button_label))),
    h('section', { className: 'section process' }, h('h2', {}, d.process?.heading),
      h('ol', { className: 'steps' }, (d.process?.steps || []).map((s, i) => h('li', { key: i }, h('h3', {}, s.title), h('p', {}, s.text))))),
    h('section', { className: 'section about' }, h('h2', {}, d.about?.heading), h('div', {}, h('p', { className: 'lead' }, d.about?.lead), h('p', {}, d.about?.text)))));

  preview('portfolio', (d, props) => h('article', { className: 'section story' },
    h('h1', {}, d.title), h('p', { className: 'story-meta' }, d.category), h('p', { className: 'story-lead' }, d.summary),
    image(props, d.cover, d.cover_alt), h('div', { className: 'prose' }, props.widgetFor('body')),
    h('div', { className: 'gallery' }, (d.gallery || []).map((g, i) => h('figure', { key: i }, image(props, g.image, g.alt), h('figcaption', {}, g.caption))))));

  preview('pages', (d, props) => h('article', { className: 'section story' }, h('h1', {}, d.title), h('div', { className: 'prose' }, props.widgetFor('body'))));

  preview('testimonials', (d) => h('section', { className: 'section quotes' }, h('div', { className: 'quote-grid' },
    h('figure', {}, h('blockquote', {}, h('p', {}, d.quote)), h('figcaption', {}, h('strong', {}, d.person), d.role ? ', ' + d.role : '')))));
})();
