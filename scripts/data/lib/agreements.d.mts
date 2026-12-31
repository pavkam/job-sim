export function agreementName(title: string): string;
export interface Listed {
  readonly name: string;
  readonly title: string;
  readonly kind: string;
  readonly since: string;
  readonly source: string;
  readonly wto?: string;
}
export function writeAgreements(list: readonly Listed[]): Promise<void>;
