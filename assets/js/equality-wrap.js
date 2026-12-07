/* Keep each step of a long derivation on its own line on narrow screens. */
(() => {
  const tokens = /\\(?:begin|end)\s*\{[^{}]+\}|\\\\(?:\s*\[[^\]]*\])?|\\(?:left|right)\b\s*(?:\\[a-zA-Z]+|\\.|[^\s])|\\[a-zA-Z]+|\\.|%[^\n]*|[{}()[\]=&<>]/g;

  const relation = /^(?:[=<>]|\\(?:leq?|geq?|neq|approx|sim|equiv))$/;
  const separator = /^\\q?quad$/;

  function scanTopLevel(tex) {
    const marks = [];
    let groups = 0, brackets = 0, environments = 0;
    for (const match of tex.matchAll(tokens)) {
      const token = match[0];
      if (token.startsWith('\\begin')) environments++;
      else if (token.startsWith('\\end')) environments--;
      else if (environments) continue;
      else if (token === '{') groups++;
      else if (token === '}') groups--;
      else if (!groups) {
        if (token === '(' || token === '[' || /^\\left\b/.test(token)) brackets++;
        else if (token === ')' || token === ']' || /^\\right\b/.test(token)) {
          brackets = Math.max(0, brackets - 1);
        } else if (!brackets && ((relation.test(token) || separator.test(token)) || token === '&' || token.startsWith('\\\\'))) {
          marks.push({token, index: match.index});
        }
      }
    }
    return marks;
  }

  function chainRelations(marks) {
    const boundary = marks.find(({token}) => separator.test(token))?.index ?? Infinity;
    return marks.filter(({token, index}) => index < boundary && relation.test(token));
  }

  function breakRow(row, aligned, overflow) {
    const marks = scanTopLevel(row);
    const relations = chainRelations(marks);
    const tabs = marks.filter(({token}) => token === '&');
    if (tabs.length > 1 || (tabs.length && relations.length && tabs[0].index > relations[0].index)) {
      return row;
    }
    const breaks = overflow
      ? marks.filter(({token, index}) => {
          const left = row.slice(0, index).replace('&', '').trimEnd();
          const right = row.slice(index + token.length).trim();
          return (relations.length >= 2 && left.trim() && relations.some(mark => mark.index === index)) ||
            (separator.test(token) && /[,;]$/.test(left) && right && !right.startsWith('&'));
        })
      : relations.filter(({token}) => token === '=').slice(1);
    if (!breaks.length) return row;
    const parts = [row.slice(0, breaks[0].index).trimEnd()];
    for (let i = 0; i < breaks.length; i++) {
      const {token, index} = breaks[i];
      const start = index + (separator.test(token) ? token.length : 0);
      parts.push((aligned ? '&' : '') + row.slice(start, breaks[i + 1]?.index).trim());
    }
    return parts.join('\\\\[.3em]\n');
  }

  function wrap(tex, overflow = false) {
    if (/\\(?:label|tag|ref|eqref|def|newcommand|not)\b|%/.test(tex)) return tex;
    const multiline = /^(\\begin\{(aligned|gathered)\})([\s\S]*)(\\end\{\2\})$/.exec(tex.trim());
    if (multiline) {
      const [, start, type, body, end] = multiline;
      let rows = '', offset = 0;
      for (const mark of scanTopLevel(body)) {
        if (!mark.token.startsWith('\\\\')) continue;
        rows += breakRow(body.slice(offset, mark.index), type === 'aligned', overflow) + mark.token;
        offset = mark.index + mark.token.length;
      }
      return start + rows + breakRow(body.slice(offset), type === 'aligned', overflow) + end;
    }
    const marks = scanTopLevel(tex);
    if (marks.some(({token}) => !(relation.test(token) || separator.test(token)))) return tex;
    const wrapped = breakRow(tex, false, overflow);
    return wrapped === tex ? tex : '\\begin{gathered}' + wrapped + '\\end{gathered}';
  }

  const wrappedItems = new WeakSet();
  const startup = window.MathJax.startup = window.MathJax.startup || {};
  startup.pageReady = () => MathJax.startup.defaultPageReady().then(() => {
    if (!window.matchMedia('(max-width: 900px)').matches) return;
    const document = MathJax.startup.document;
    for (const math of document.math) {
      if (!math.display) continue;
      const root = math.typesetRoot;
      if (root.scrollWidth > root.clientWidth + 1) {
        const wrapped = wrap(math.math, true);
        if (wrapped !== math.math) {
          math.math = wrapped;
          // Recompile the same item, so MathJax retains ownership of its DOM node.
          math.rerender(document, MathJax._.core.MathItem.STATE.COMPILED);
          wrappedItems.add(math);
        } else if (chainRelations(scanTopLevel(math.math)).length === 1) {
          wrappedItems.add(math);
        }
      }
      const rendered = math.typesetRoot;
      if (wrappedItems.has(math) || rendered.closest('.fit-equation')) {
        rendered.classList.add('wrapped-equalities');
      }
      const svg = rendered.querySelector(':scope > svg');
      const width = svg?.getAttribute('width');
      if (width && /^\d+(?:\.\d+)?(?:ex|em)$/.test(width)) {
        svg.style.setProperty('--math-natural-width', width);
      }
    }
  });
  startup.ready = () => {
    MathJax.startup.defaultReady();
    const tex = MathJax.startup.document.inputJax.find(input => input.name === 'TeX');
    if (!tex) return;
    tex.preFilters.add(({math}) => {
      if (math.display && window.matchMedia('(max-width: 900px)').matches) {
        const wrapped = wrap(math.math);
        if (wrapped !== math.math) {
          math.math = wrapped;
          wrappedItems.add(math);
        }
      }
    });
  };
})();
