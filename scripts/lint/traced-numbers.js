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
