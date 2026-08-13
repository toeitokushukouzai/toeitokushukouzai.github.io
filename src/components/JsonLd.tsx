type JsonLdProps = {
  data: object;
};

export const JsonLd = ({ data }: JsonLdProps) => (
  <script
    type="application/ld+json"
    // biome-ignore lint/security/noDangerouslySetInnerHtml: schema.org構造化データ(JSON-LD)の埋め込みのため
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
  />
);
