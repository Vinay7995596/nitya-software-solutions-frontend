export function Status({ value }: { value: string }) {
  const className = `status ${value.toLowerCase().replace(' ', '-')}`;
  return <b className={className}>{value}</b>;
}
