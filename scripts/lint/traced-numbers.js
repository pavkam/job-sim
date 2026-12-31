/**
 * Lint rules for model/: a number there comes from one of the makers in model/kit/number.ts, with its source or its reason, and is
 * worked with by its own methods. See docs/decisions/traced-numbers.md.
 */

/** They give a number its unit. */
const UNITS = new Set([
  'share',
  'ofGdp',
  'people',
  'dollarsAYear',
  'dollarsAYearEach',
  'dollars',
  'months',
  'monthsAYear',
  'years',
  'ratio',
  'index',
  'per100k',
  'perMillion',
  'aYear',
  'count',
  'calendarYear',
  'list',
  'table',
]);
/** They give it its source or its reason, and an error. */
const MAKERS = new Set([
  'statistic',
  'assumption',
  'definition',
  'measured',
  'modelled',
  'estimated',
]);

/** Of these, the ones that are told the error, right after the value. */
const SAY_ERROR = new Set(['statistic', 'assumption']);

const nameOf = ({ callee }) => {
  if (callee.type === 'Identifier') {
    return callee.name;
  }
  // table(unit, columns)(rows)
  return callee.type === 'CallExpression' ? nameOf(callee) : undefined;
};
const isMethod = ({ callee }, name) =>
  callee.type === 'MemberExpression' && !callee.computed && callee.property.name === name;
/** They make a publisher's or a method's list, see model/kit/series.ts. A list knows its source, so its `of` gives a number one. */
const LISTS = new Set(['measures', 'models', 'guesses']);
/** They put numbers under the names of a table, inside `of`. */
const SHAPES = new Set(['row', 'grid']);
const madeAs = (name, scope) => {
  for (let one = scope; one; one = one.upper) {
    const [made] = one.set.get(name)?.defs ?? [];
    if (made) {
      return made;
    }
  }
  return undefined;
};
/** Whether a name comes from a file of ours, such as kit/series, and not from something with the same name. */
const isFrom = (name, scope, path) => {
  const made = madeAs(name, scope);
  return made?.type === 'ImportBinding' && path.test(made.parent.source.value);
};
/** Whether this is `by.work.averagePay.of(…)` with the lists of model/series, or the `of` of a list that the same file makes. */
const isOfList = (call, scope) => {
  if (!isMethod(call, 'of')) {
    return false;
  }
  let owner = call.callee.object;
  if (owner.type === 'Identifier') {
    const init = madeAs(owner.name, scope)?.node.init;
    return (
      init?.type === 'CallExpression' &&
      LISTS.has(nameOf(init)) &&
      isFrom(nameOf(init), scope, /^(\.\.\/)+kit\/series$/)
    );
  }
  while (owner.type === 'MemberExpression' && !owner.computed) {
    owner = owner.object;
  }
  return (
    owner.type === 'Identifier' && owner.name === 'by' && isFrom('by', scope, /^(\.\.\/)+series$/)
  );
};
/**
 * The call of this method that a number is given to as it is, alone or in a table of numbers, with the argument it stands in. What is worked
 * out there has no trace.
 */
const givenTo = (node, method) => {
  for (let [inner, outer] = [node, node.parent]; outer; [inner, outer] = [outer, outer.parent]) {
    if (outer.type === 'CallExpression' && isMethod(outer, method)) {
      return { call: outer, position: outer.arguments.indexOf(inner), alone: inner === node };
    }
    const passes =
      ['ObjectExpression', 'Property', 'ArrayExpression'].includes(outer.type) ||
      (outer.type === 'UnaryExpression' && outer.operator === '-') ||
      (outer.type === 'CallExpression' && SHAPES.has(nameOf(outer)));
    if (!passes) {
      return undefined;
    }
  }
  return undefined;
};
/** The value or the year in `of`. */
const isGivenToList = (node, scope) => {
  const given = givenTo(node, 'of');
  return (
    given !== undefined &&
    (given.position === 0 || (given.position === 1 && given.alone)) &&
    isOfList(given.call, scope)
  );
};
/** Whether this is a number with its source or its reason: made by one of the makers or by a list, also with more said about it. */
const isTraced = (node, scope) => {
  let call = node;
  while (
    call.type === 'CallExpression' &&
    ['annotate', 'within', 'between'].some(method => isMethod(call, method))
  ) {
    call = call.callee.object;
  }
  return call.type === 'CallExpression' && (MAKERS.has(nameOf(call)) || isOfList(call, scope));
};
/** The words of a reason, or a name that stands for them. */
const isReason = node =>
  node !== undefined && !(node.type === 'Literal' && String(node.value ?? '').trim() === '');
/** The ends of a range of ours, `estimated(…).between({ low, high }, reason)`. Without the reason nobody knows where they come from. */
const isGivenToRange = (node, scope) => {
  const given = givenTo(node, 'between');
  return (
    given?.position === 0 &&
    isReason(given.call.arguments[1]) &&
    isTraced(given.call.callee.object, scope)
  );
};
const KIT_CHECK = /^(\.\.\/)+kit\/check$/;
/** Whether this is `check(…)` of kit/check, also as `check(…).own()`. It names who looked, when, and the second source. */
const isCheck = (node, scope) => {
  let call = node;
  if (call.type === 'CallExpression' && isMethod(call, 'own')) {
    call = call.callee.object;
  }
  return (
    call.type === 'CallExpression' &&
    call.callee.type === 'Identifier' &&
    call.callee.name === 'check' &&
    isFrom('check', scope, KIT_CHECK)
  );
};
/** The numbers of a check, given as they are: in the lines of `with`, or how many numbers `every` covers. */
const isGivenToCheck = (node, scope) => {
  let inner = node;
  let outer = node.parent;
  let method = 'with';
  let position = 1;
  if (
    outer.type === 'CallExpression' &&
    outer.callee.type === 'Identifier' &&
    outer.callee.name === 'every' &&
    outer.arguments[0] === node &&
    isFrom('every', scope, KIT_CHECK)
  ) {
    [inner, outer] = [outer, outer.parent];
    [method, position] = ['of', 0];
  }
  while (
    ['ObjectExpression', 'Property', 'ArrayExpression'].includes(outer.type) ||
    (outer.type === 'UnaryExpression' && outer.operator === '-')
  ) {
    [inner, outer] = [outer, outer.parent];
  }
  return (
    outer.type === 'CallExpression' &&
    isMethod(outer, method) &&
    outer.arguments.indexOf(inner) === position &&
    isCheck(outer.callee.object, scope)
  );
};
const KIT_PAST = /^(\.\.\/)+kit\/past$/;
const KIT_EFFECT = /^(\.\.\/)+kit\/effect$/;
/** What a study found, which of them are drawn together and what a study saw. Their types ask for the sources. */
const STUDIES = new Set(['effect', 'tie', 'span']);
/** The numbers of a study or a past crisis, given as they are. `past(…)` is told its source before its numbers. */
const isGivenToStudy = (node, scope) => {
  let [inner, outer] = [node, node.parent];
  while (
    ['ObjectExpression', 'Property', 'ArrayExpression'].includes(outer.type) ||
    (outer.type === 'UnaryExpression' && outer.operator === '-')
  ) {
    [inner, outer] = [outer, outer.parent];
  }
  if (outer.type !== 'CallExpression') {
    return false;
  }
  const { callee } = outer;
  const position = outer.arguments.indexOf(inner);
  if (callee.type === 'Identifier') {
    return (
      position === 0 &&
      inner.type === 'ObjectExpression' &&
      STUDIES.has(callee.name) &&
      isFrom(callee.name, scope, KIT_EFFECT)
    );
  }
  const made = callee.type === 'MemberExpression' ? callee.object : undefined;
  return (
    ((isMethod(outer, 'of') && position === 0) || (isMethod(outer, 'with') && position === 1)) &&
    made?.type === 'CallExpression' &&
    made.callee.type === 'Identifier' &&
    made.callee.name === 'past' &&
    isFrom('past', scope, KIT_PAST)
  );
};
/** The calls around a node, from the inside out, each with the argument that the node stands in. */
function* callsAround(node) {
  for (let [inner, outer] = [node, node.parent]; outer; [inner, outer] = [outer, outer.parent]) {
    if (outer.type === 'CallExpression' && outer.callee !== inner) {
      yield [outer, outer.arguments.indexOf(inner)];
    }
  }
}

const bareNumbers = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      bare: 'A bare number. Say where it comes from: statistic(share({{raw}}), error, source.at(…), what it is), or assumption(…) with its reason.',
      unmade:
        '{{unit}}() only gives a unit. Put it into statistic, assumption, definition, measured, modelled or estimated.',
    },
  },
  create: context => ({
    Literal(node) {
      // 0 and 1 count and point, they say nothing about the world.
      if (typeof node.value !== 'number' || node.value === 0 || node.value === 1) {
        return;
      }
      const scope = context.sourceCode.getScope(node);
      const ways = [isGivenToList, isGivenToRange, isGivenToCheck, isGivenToStudy];
      if (ways.some(given => given(node, scope))) {
        return;
      }
      for (const [call, position] of callsAround(node)) {
        const name = nameOf(call);
        // The year of a place, or an error.
        if (
          (isMethod(call, 'at') && position === 1) ||
          (isMethod(call, 'within') && position === 0) ||
          UNITS.has(name) ||
          (SAY_ERROR.has(name) && position === 1)
        ) {
          return;
        }
      }
      context.report({ node, messageId: 'bare', data: { raw: node.raw } });
    },
    CallExpression(node) {
      const name = nameOf(node);
      if (
        !UNITS.has(name) ||
        (node.parent.type === 'CallExpression' && node.parent.callee === node)
      ) {
        return;
      }
      const [around] = callsAround(node);
      if (!around || !MAKERS.has(nameOf(around[0])) || around[1] !== 0) {
        context.report({ node, messageId: 'unmade', data: { unit: name } });
      }
    },
  }),
};

const SIGNS = new Set(['*', '/', '%', '**', '-']);
const readsValue = node =>
  node.type === 'MemberExpression' && !node.computed && node.property.name === 'value';
const untraced = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      sum: 'This calculation leaves no trace. Use multiply, divide, plus, minus or sum of the numbers themselves.',
      again:
        'A number that was taken out of another loses its source and its error. Work with the number itself.',
      cast: 'A cast gets past the check that a number has a source.',
      source: 'Sources stand in model/sources.ts, each once, with the day it was read.',
      exact:
        'Exact numbers stand in model/definitions.ts. What we take to be so is an assumption, with its reason and how far off it may be.',
    },
  },
  create: context => {
    const isIn = name => context.filename.replaceAll('\\', '/').endsWith(`/model/${name}.ts`);
    return {
      BinaryExpression(node) {
        const adds = node.operator === '+' && (readsValue(node.left) || readsValue(node.right));
        if (SIGNS.has(node.operator) || adds) {
          context.report({ node, messageId: 'sum' });
        }
      },
      'MemberExpression[object.name="Math"]'(node) {
        context.report({ node, messageId: 'sum' });
      },
      MemberExpression(node) {
        if (readsValue(node) && [...callsAround(node)].some(([call]) => UNITS.has(nameOf(call)))) {
          context.report({ node, messageId: 'again' });
        }
      },
      'TSAsExpression > TSTypeReference[typeName.name=/^(Known|Single|Sealed|Source|Place)$/]'(
        node,
      ) {
        context.report({ node, messageId: 'cast' });
      },
      'TSAsExpression > TSNeverKeyword'(node) {
        context.report({ node, messageId: 'cast' });
      },
      'CallExpression[callee.name="definition"]'(node) {
        if (!isIn('definitions')) {
          context.report({ node, messageId: 'exact' });
        }
      },
      'CallExpression[callee.name="source"]'(node) {
        if (!isIn('sources')) {
          context.report({ node, messageId: 'source' });
        }
      },
    };
  },
};

export default { rules: { 'bare-numbers': bareNumbers, untraced } };
