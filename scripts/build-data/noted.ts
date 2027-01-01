/** The same TypeScript module can be imported twice. Only imports descended from ?noted
 * carry this transform. Ordinary runs, including the world and range workers, use the unmodified engine. */
import { dirname, join, relative } from 'node:path';
import ts from 'typescript';
import type { Plugin } from 'vite';

const K = ts.SyntaxKind;
const operators = new Map<ts.SyntaxKind, string>([
  [K.PlusToken, 'add'],
  [K.MinusToken, 'subtract'],
  [K.AsteriskToken, 'multiply'],
  [K.SlashToken, 'divide'],
  [K.AsteriskAsteriskToken, 'power'],
  [K.PercentToken, 'remainder'],
  [K.EqualsEqualsEqualsToken, 'equal'],
  [K.ExclamationEqualsEqualsToken, 'different'],
]);
const changes = new Map<ts.SyntaxKind, string>([
  [K.PlusEqualsToken, 'add'],
  [K.MinusEqualsToken, 'subtract'],
  [K.AsteriskEqualsToken, 'multiply'],
  [K.SlashEqualsToken, 'divide'],
  [K.AsteriskAsteriskEqualsToken, 'power'],
  [K.PercentEqualsToken, 'remainder'],
]);
const constructors = new Map([
  ['Float64Array', 'Floats'],
  ['Map', 'Keys'],
  ['Set', 'Members'],
  ['Array', 'List'],
]);

export function noteArithmetic(code: string, fileName: string, runtime: string): string {
  const f = ts.factory;
  const field = (name: string) =>
    f.createPropertyAccessExpression(f.createIdentifier('__note'), name);
  const call = (name: string, ...args: ts.Expression[]) =>
    f.createCallExpression(field(name), undefined, args);
  const arrow = (body: ts.Expression) =>
    f.createArrowFunction(
      undefined,
      undefined,
      [],
      undefined,
      f.createToken(K.EqualsGreaterThanToken),
      body,
    );
  const transformer: ts.TransformerFactory<ts.SourceFile> = context => root => {
    const child = (node: ts.Expression) => ts.visitNode(node, visit, ts.isExpression);
    const branch = (node: ts.Statement) => ts.visitNode(node, visit, ts.isStatement);
    const test = (node: ts.Expression) => call('plain', child(node));
    const visit = (node: ts.Node): ts.Node => {
      if (
        ts.isTypeNode(node) ||
        ts.isInterfaceDeclaration(node) ||
        ts.isTypeAliasDeclaration(node) ||
        ts.isImportDeclaration(node) ||
        ts.isExportDeclaration(node)
      ) {
        return node;
      }
      if (ts.isForStatement(node)) {
        // A counter updated in the body can carry a recorded zero (for instance the number
        // of unassigned jobs). Compare its value, including in strict equality checks.
        return f.updateForStatement(
          node,
          node.initializer,
          node.condition && test(node.condition),
          node.incrementor,
          branch(node.statement),
        );
      }
      if (ts.isElementAccessExpression(node)) {
        return f.updateElementAccessExpression(
          node,
          child(node.expression),
          node.argumentExpression,
        );
      }
      if (ts.isIfStatement(node)) {
        return f.updateIfStatement(
          node,
          test(node.expression),
          branch(node.thenStatement),
          node.elseStatement && branch(node.elseStatement),
        );
      }
      if (ts.isWhileStatement(node)) {
        return f.updateWhileStatement(node, test(node.expression), branch(node.statement));
      }
      if (ts.isDoStatement(node)) {
        return f.updateDoStatement(node, branch(node.statement), test(node.expression));
      }
      if (ts.isSwitchStatement(node)) {
        return f.updateSwitchStatement(
          node,
          test(node.expression),
          ts.visitEachChild(node.caseBlock, visit, context),
        );
      }
      if (ts.isConditionalExpression(node)) {
        return f.updateConditionalExpression(
          node,
          test(node.condition),
          node.questionToken,
          child(node.whenTrue),
          node.colonToken,
          child(node.whenFalse),
        );
      }
      if (ts.isTypeOfExpression(node)) {
        return f.createTypeOfExpression(test(node.expression));
      }
      if (ts.isBinaryExpression(node)) {
        const op = node.operatorToken.kind;
        const method = operators.get(op);
        if (method) {
          return call(method, child(node.left), child(node.right));
        }
        const change = changes.get(op);
        if (change) {
          const left = child(node.left);
          const right = child(node.right);
          // Keep the receiver and index single-evaluation, even for an indexed update with a side effect.
          let ref = left;
          while (ts.isNonNullExpression(ref) || ts.isParenthesizedExpression(ref)) {
            ref = ref.expression;
          }
          if (ts.isElementAccessExpression(ref)) {
            return call(
              'update',
              ref.expression,
              ref.argumentExpression,
              field(change),
              arrow(right),
            );
          }
          if (ts.isPropertyAccessExpression(ref) && ts.isIdentifier(ref.name)) {
            return call(
              'update',
              ref.expression,
              f.createStringLiteral(ref.name.text),
              field(change),
              arrow(right),
            );
          }
          return f.createAssignment(left, call(change, left, right));
        }
        if (op === K.AmpersandAmpersandToken || op === K.BarBarToken) {
          // A boxed zero must still be false. The right branch stays lazy.
          return call(
            op === K.AmpersandAmpersandToken ? 'and' : 'or',
            child(node.left),
            arrow(child(node.right)),
          );
        }
        if (
          op === K.InstanceOfKeyword &&
          ts.isIdentifier(node.right) &&
          node.right.text === 'Float64Array'
        ) {
          return call('isFloat', child(node.left));
        }
      }
      if (ts.isPrefixUnaryExpression(node)) {
        if (node.operator === K.MinusToken && !ts.isNumericLiteral(node.operand)) {
          return call('negate', child(node.operand));
        }
        if (node.operator === K.ExclamationToken) {
          return f.createLogicalNot(test(node.operand));
        }
      }
      if (ts.isNewExpression(node) && ts.isIdentifier(node.expression)) {
        const name = constructors.get(node.expression.text);
        if (name) {
          return f.createNewExpression(field(name), undefined, node.arguments?.map(child));
        }
      }
      if (ts.isCallExpression(node) && ts.isIdentifier(node.expression)) {
        if (
          node.expression.text === 'equation' ||
          node.expression.text === 'recordedFact' ||
          node.expression.text === 'allocation' ||
          node.expression.text === 'outsideCountry'
        ) {
          return call(node.expression.text, ...node.arguments.map(child));
        }
        if (node.expression.text === 'Boolean' && node.arguments[0]) {
          return f.createCallExpression(node.expression, undefined, [test(node.arguments[0])]);
        }
      }
      if (ts.isPropertyAccessExpression(node) && ts.isIdentifier(node.expression)) {
        const name = node.name.text;
        switch (node.expression.text) {
          case 'Float64Array':
            return f.createPropertyAccessExpression(field('Floats'), name);
          case 'Math':
            return f.createPropertyAccessExpression(field('math'), name);
          case 'Number':
            if (['isFinite', 'isNaN', 'isInteger', 'isSafeInteger'].includes(name)) {
              return field(name);
            }
            break;
          case 'Array':
            if (name === 'isArray') {
              return field('isArray');
            }
            break;
          case 'Object':
            if (name === 'is') {
              return field('same');
            }
            break;
        }
      }
      return ts.visitEachChild(node, visit, context);
    };
    return ts.visitEachChild(root, visit, context);
  };
  const compiled = ts.transpileModule(code, {
    fileName,
    compilerOptions: {
      target: ts.ScriptTarget.ESNext,
      module: ts.ModuleKind.ESNext,
      verbatimModuleSyntax: false,
    },
    transformers: { before: [transformer] },
  });
  return 'import * as __note from ' + JSON.stringify(runtime) + ';\n' + compiled.outputText;
}

const suffix = '?noted';
export function notedEngine(): Plugin {
  const engine = join(import.meta.dirname, '../../src/engine');
  return {
    name: 'noted-engine',
    enforce: 'pre',
    async resolveId(source, importer) {
      if (!source.endsWith(suffix) && (!importer?.endsWith(suffix) || !source.startsWith('.'))) {
        return null;
      }
      const target = await this.resolve(
        source.replace(/\?noted$/, ''),
        importer?.replace(/\?noted$/, ''),
        { skipSelf: true },
      );
      if (
        !target ||
        !target.id.startsWith(join(engine, 'model') + '/') ||
        !target.id.endsWith('.ts')
      ) {
        return null;
      }
      return target.id + suffix;
    },
    transform(code, id) {
      if (!id.endsWith(suffix)) {
        return null;
      }
      const file = id.slice(0, -suffix.length);
      const runtime = relative(dirname(file), join(engine, 'trace/runtime.ts'));
      return { code: noteArithmetic(code, file, runtime), map: null };
    },
  };
}
