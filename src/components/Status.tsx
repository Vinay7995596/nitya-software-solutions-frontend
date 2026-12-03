export function Status({ value }: { value: string }) {
  const v = (value ?? '').toString();
  const className = `status ${v.toLowerCase().replace(/\s+/g, '-')}`;
  return <b className={className}>{v || 'Active'}</b>;
}
