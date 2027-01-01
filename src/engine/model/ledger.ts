import { NODE_COUNT, nodeIndex, type Flow, type NodeId } from '../../contract';

const NO_HISTORY = new Float64Array(0);

interface Route extends Flow {
  /** Everything that should have moved so far, with fractions. */
  due: number;
  moved: number;
}

/**
 * Turns the model's fractions into whole people. Each route moves the rounded running total of what is due, so its error
 * is never more than half a person and doesn't grow. Nobody leaves a place that is empty: they go a month later.
 */
export class Ledger {
  readonly people: readonly Float64Array[];
  private readonly routes = new Map<number, Route>();
  private readonly now: number[];
  private readonly months: number;

  /** With zero months only keep current counts, for readers abroad. */
  constructor(start: readonly number[], months: number) {
    this.months = months;
    this.now = start.slice();
    this.people = start.map(count => {
      const values = new Float64Array(months + 1);
      values[0] = count;
      return values;
    });
  }

  add(from: NodeId, to: NodeId, amount: number): void {
    if (amount <= 0) {
      return;
    }
    const a = nodeIndex(from);
    const b = nodeIndex(to);
    const key = a * NODE_COUNT + b;
    let route = this.routes.get(key);
    if (route === undefined) {
      route = {
        from: a,
        to: b,
        people: this.months === 0 ? NO_HISTORY : new Float64Array(this.months + 1),
        due: 0,
        moved: 0,
      };
      this.routes.set(key, route);
    }
    route.due += amount;
  }

  close(month: number): void {
    // Twice, because someone may arrive in a place on a later route and move on in the same month.
    for (let pass = 0; pass < 2; pass++) {
      for (const route of this.routes.values()) {
        const wanted = Math.floor(route.due + 0.5) - route.moved;
        const moving = Math.min(wanted, this.now[route.from]!);
        if (moving > 0) {
          this.now[route.from]! -= moving;
          this.now[route.to]! += moving;
          route.moved += moving;
          if (this.months > 0) {
            route.people[month]! += moving;
          }
        }
      }
    }
    if (this.months > 0) {
      this.now.forEach((count, node) => (this.people[node]![month] = count));
    }
  }

  /** The most people on one route who should have moved by now and couldn't, as the place they leave was empty. Rounding at most. */
  waiting(): number {
    return Math.max(0, ...[...this.routes.values()].map(({ due, moved }) => due - moved));
  }

  count(node: NodeId): number {
    return this.now[nodeIndex(node)]!;
  }

  flows(): Flow[] {
    return [...this.routes.values()].map(({ from, to, people }) => ({ from, to, people }));
  }
}
