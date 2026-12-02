export function AvatarLetter({ name }: { name: string }) {
  const initials = name.split(' ').map(n => n[0]).join('');
  return <div className="avatar">{initials}</div>;
}
