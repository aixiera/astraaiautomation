// Renders a string with [label](href) links, **bold** and *italic*. Internal links are plain <a href>;
// App.jsx handles client-side navigation.
const TOKEN = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|(?<![*\w])\*([^*]+)\*(?![*\w])/g;

export default function RichText({ text }) {
  const out = [];
  let last = 0;
  let m;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      const external = /^https?:\/\//.test(m[2]);
      out.push(<a key={m.index} href={m[2]} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{m[1]}</a>);
    } else if (m[3] !== undefined) out.push(<strong key={m.index}>{m[3]}</strong>);
    else out.push(<em key={m.index}>{m[4]}</em>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
