const GoogleAnalytics = () => {
  return (
    <div
      // biome-ignore lint/security/noDangerouslySetInnerHtml: gtag.jsの埋め込みタグを挿入するため
      dangerouslySetInnerHTML={{
        __html: `
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-N9XRYZT7DL"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
  
    gtag('config', 'G-N9XRYZT7DL');
  </script>`,
      }}
    />
  );
};

export default GoogleAnalytics;
