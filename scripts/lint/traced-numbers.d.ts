import type { Rule } from 'eslint';

declare const plugin: {
  readonly rules: Readonly<Record<'bare-numbers' | 'untraced', Rule.RuleModule>>;
};
export default plugin;
