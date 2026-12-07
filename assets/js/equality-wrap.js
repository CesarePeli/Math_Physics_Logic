/* Keep each step of a long derivation on its own line on narrow screens. */
(() => {
  const tokens = /\\(?:begin|end)\s*\{[^{}]+\}|\\\\(?:\s*\[[^\]]*\])?|\\(?:left|right)\b\s*(?:\\[a-zA-Z]+|\\.|[^\s])|\\[a-zA-Z]+|\\.|%[^\n]*|[{}()[\]=&]/g;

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
        } else if (!brackets && (token === '=' || token === '&' || token.startsWith('\\\\'))) {
          marks.push({token, index: match.index});
        }
      }
    }
    return marks;
  }

  function breakRow(row, aligned) {
    const marks = scanTopLevel(row);
    const equals = marks.filter(({token}) => token === '=');
    const tabs = marks.filter(({token}) => token === '&');
    if (equals.length < 3 || tabs.length > 1 || (tabs.length && tabs[0].index > equals[0].index)) {
      return row;
    }
    const parts = [row.slice(0, equals[1].index).trimEnd()];
    for (let i = 1; i < equals.length; i++) {
      parts.push((aligned ? '&' : '') + row.slice(equals[i].index, equals[i + 1]?.index).trimEnd());
    }
    return parts.join('\\\\[.3em]\n');
  }

  function wrap(tex) {
    const multiline = /^(\\begin\{(aligned|gathered)\})([\s\S]*)(\\end\{\2\})$/.exec(tex.trim());
    if (multiline) {
      const [, start, type, body, end] = multiline;
      let rows = '', offset = 0;
      for (const mark of scanTopLevel(body)) {
        if (!mark.token.startsWith('\\\\')) continue;
        rows += breakRow(body.slice(offset, mark.index), type === 'aligned') + mark.token;
        offset = mark.index + mark.token.length;
      }
      return start + rows + breakRow(body.slice(offset), type === 'aligned') + end;
    }
    const marks = scanTopLevel(tex);
    if (marks.some(({token}) => token !== '=')) return tex;
    const wrapped = breakRow(tex, false);
    return wrapped === tex ? tex : '\\begin{gathered}' + wrapped + '\\end{gathered}';
  }

  const wrappedItems = new WeakSet();
  const startup = window.MathJax.startup = window.MathJax.startup || {};
  startup.pageReady = () => MathJax.startup.defaultPageReady().then(() => {
    for (const math of MathJax.startup.document.math) {
      if (wrappedItems.has(math)) math.typesetRoot.classList.add('wrapped-equalities');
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
