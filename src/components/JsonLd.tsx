/** Data terstruktur untuk mesin pencari. "<" diloloskan supaya isi berita tidak bisa menutup tag script. */
const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
);

export default JsonLd;
