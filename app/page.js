const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=%E5%BA%9C%E4%B8%ADBAR%203D%20%E6%9D%B1%E4%BA%AC%E9%83%BD%E5%BA%9C%E4%B8%AD%E5%B8%82%E4%BD%8F%E5%90%89%E7%94%BA2%E4%B8%81%E7%9B%AE17-2";
const instagramUrl = "https://www.instagram.com/fuchu.bar3d";
const address = "〒183-0034 東京都府中市住吉町2丁目17-2 中河原ビル202";

const faqs = [
  {
    q: "府中BAR 3Dはどこにありますか？",
    a: `${address}にあります。京王線・中河原駅近くです。`,
  },
  {
    q: "何時から営業していますか？",
    a: "Googleビジネスプロフィールでは19:00営業開始と案内されています。曜日ごとの終了時刻や臨時変更は、来店前にInstagramまたは電話でご確認ください。",
  },
  {
    q: "電話番号は？",
    a: "080-5505-4044です。",
  },
  {
    q: "どのようなお店ですか？",
    a: "2026年6月に府中市住吉町でオープンしたバーです。仕事帰りの一杯、二軒目、一人飲みなど、さまざまな場面で利用できるお店として案内されています。",
  },
  {
    q: "最新情報はどこで確認できますか？",
    a: "公式Instagram（@fuchu.bar3d）をご確認ください。",
  },
];

const jpBaseTerms = [
  "府中BAR 3D","府中バー3D","BAR 3D","バー3D","3D 中河原","府中市 バー","府中市住吉町 バー","住吉町 バー","中河原 バー","中河原駅 バー","中河原駅近く バー","京王線 バー","京王線中河原駅 バー","府中 夜 お酒","中河原 夜 お酒","府中 一人飲み","中河原 一人飲み","府中 二軒目","中河原 二軒目","府中 仕事帰り バー","中河原 仕事帰り","府中 飲み会","中河原 飲み会","府中 カウンターバー検索","中河原 バー検索","府中 BAR","中河原 BAR","府中 ナイトスポット","中河原 ナイトスポット","府中市住吉町2丁目","中河原ビル バー","中河原ビル202","府中BAR 3D 住所","府中BAR 3D 電話","府中BAR 3D 営業時間","府中BAR 3D アクセス","府中BAR 3D 地図","府中BAR 3D Instagram","府中BAR 3D インスタ","府中BAR 3D 予約確認","府中BAR 3D 行き方","府中BAR 3D 最寄り駅","府中BAR 3D 中河原駅","府中BAR 3D 住吉町","府中BAR 3D 2026年オープン","中河原 新しいバー","府中 新しいバー","府中市 バー 電話","中河原 バー 電話","府中市 バー 営業時間","中河原 バー 営業時間","府中市 バー アクセス","中河原駅 バー アクセス","府中 夜 営業","中河原 夜 営業","多摩地域 バー","東京都府中市 バー","府中市 お酒","中河原 お酒","府中市 夜の店","中河原 夜の店","府中駅周辺 バー検索","分倍河原周辺 バー検索","聖蹟桜ヶ丘周辺 バー検索","多摩市周辺 バー検索","国立市周辺 バー検索","日野市周辺 バー検索","調布市周辺 バー検索","中河原駅から行けるバー","京王線沿線 バー","府中市 友人と飲む","中河原 友人と飲む","府中市 気軽なバー","中河原 気軽なバー","府中市 初めて バー","中河原 初めて バー","府中市 19時 バー","中河原 19時 バー","住吉町2-17-2","東京都府中市住吉町2-17-2","183-0034 バー","080-5505-4044","fuchu.bar3d","府中BAR3D Googleマップ","府中BAR3D 公式情報","府中BAR3D 店舗情報","府中BAR3D 最新情報","府中BAR3D 電話予約確認","中河原駅 周辺 お酒","中河原駅 周辺 夜","中河原駅 周辺 BAR","府中市住吉町 夜","住吉町 夜 営業","府中市 バー Googleマップ","中河原 バー Googleマップ","府中 BAR Instagram","中河原 BAR Instagram"
];

const enBaseTerms = [
  "Fuchu BAR 3D","BAR 3D Fuchu","Bar 3D Nakagawara","bar in Fuchu","bar in Nakagawara","bar near Nakagawara Station","Fuchu Tokyo bar","Sumiyoshicho Fuchu bar","night bar Fuchu","night bar Nakagawara","drinks in Fuchu","drinks near Nakagawara Station","local bar Fuchu","local bar Nakagawara","evening drinks Fuchu","after work drinks Fuchu","after work drinks Nakagawara","second stop bar Fuchu","second bar Nakagawara","solo drinks Fuchu","solo drinks Nakagawara","bar for friends Fuchu","bar for friends Nakagawara","Keio Line bar","bar along Keio Line","Nakagawara nightlife","Fuchu nightlife","Tokyo suburban bar","Tama area bar","bar address Fuchu BAR 3D","Fuchu BAR 3D phone","Fuchu BAR 3D opening hours","Fuchu BAR 3D directions","Fuchu BAR 3D map","Fuchu BAR 3D Instagram","Fuchu BAR 3D location","Fuchu BAR 3D official information","Fuchu BAR 3D contact","Fuchu BAR 3D access","Fuchu BAR 3D near station","Fuchu BAR 3D Sumiyoshicho","new bar Fuchu 2026","new bar Nakagawara","bar opening at 7pm Fuchu","bar opening at 19:00 Nakagawara","bar near Fuchu Sumiyoshicho","bar at Nakagawara Building","Nakagawara Building 202 bar","2-17-2 Sumiyoshicho bar","183-0034 bar","Tokyo Fuchu evening spot","where to drink in Fuchu","where to drink in Nakagawara","places for drinks near Nakagawara","Fuchu casual bar","Nakagawara casual bar","Fuchu bar phone number","Nakagawara bar phone number","Fuchu bar business hours","Nakagawara bar business hours","Fuchu bar directions","Nakagawara Station directions to bar","Fuchu bar Google Maps","Nakagawara bar Google Maps","Fuchu bar Instagram","Nakagawara bar Instagram","bar near Seiseki Sakuragaoka","bar near Bubaigawara","bar near Fuchu Station area","bar near Hino Tokyo","bar near Tama Tokyo","bar near Kunitachi Tokyo","bar near Chofu Tokyo","night drinks west Tokyo","Tama region nightlife","Keio Line evening drinks","Nakagawara Station nightlife guide","Fuchu Tokyo nightlife guide","Fuchu local drinking spot","Nakagawara local drinking spot","visit Fuchu BAR 3D","contact Fuchu BAR 3D","find Fuchu BAR 3D","directions from Nakagawara Station","bar in Sumiyoshi-cho","Tokyo 183-0034 bar","Fuchu BAR 3D phone 080-5505-4044","Fuchu BAR 3D social media","Fuchu BAR 3D latest updates","Fuchu BAR 3D June 2026 opening","Nakagawara evening bar","Fuchu evening bar","Fuchu drinks after dinner","Nakagawara drinks after dinner","bar information in English Fuchu","Fuchu bar visitor guide","Nakagawara bar location guide","Tokyo local bar search","western Tokyo bar search","bar close to Nakagawara Station"
];

const jpTerms = [...new Set([
  ...jpBaseTerms,
  ...["中河原駅", "府中市住吉町", "府中市", "京王線中河原", "多摩地域"].flatMap((area) =>
    ["バーを探す", "夜に飲む", "仕事帰りの一杯", "一人で飲む", "二軒目を探す", "営業時間を調べる", "住所を調べる", "電話番号を調べる", "Googleマップで探す", "Instagramで確認"].map((intent) => `${area} ${intent}`)
  ),
  ...["府中BAR 3D", "BAR 3D 中河原"].flatMap((name) =>
    ["店舗案内", "公式Instagram", "営業開始19時", "中河原駅近く", "住吉町2丁目", "中河原ビル202", "アクセス案内", "電話問い合わせ", "最新営業情報", "地図と行き方", "2026年6月オープン", "東京都府中市のバー", "京王線沿線のバー", "夜の立ち寄り先", "仕事帰りのお酒", "友人と飲む場所", "一人飲みの場所", "二軒目の候補", "公式店舗情報", "住所と連絡先"].map((topic) => `${name} ${topic}`)
  ),
])];

const enTerms = [...new Set([
  ...enBaseTerms,
  ...["Nakagawara Station", "Fuchu Tokyo", "Sumiyoshi-cho Fuchu", "Keio Line", "Tama area"].flatMap((area) =>
    ["bar search", "evening drinks", "after work drinks", "solo drinks", "second stop bar", "opening hours", "address and map", "phone contact", "Instagram updates", "directions to BAR 3D"].map((intent) => `${area} ${intent}`)
  ),
  ...["Fuchu BAR 3D", "BAR 3D Nakagawara"].flatMap((name) =>
    ["official guide", "near Nakagawara Station", "opens at 7 PM", "Sumiyoshi-cho address", "Nakagawara Building Room 202", "Google Maps directions", "Instagram account", "phone information", "latest business updates", "June 2026 opening", "bar in western Tokyo", "bar on the Keio Line", "place for evening drinks", "after dinner drinks", "local nightlife information", "visitor access guide", "address and telephone", "business profile", "how to get there", "official store details"].map((topic) => `${name} ${topic}`)
  ),
])];

export default function Home() {
  const siteUrl = "https://fuchu-bar-3d.vercel.app/";
  const businessLd = {
    "@context": "https://schema.org",
    "@type": "BarOrPub",
    name: "府中BAR 3D",
    alternateName: ["BAR 3D", "Fuchu BAR 3D"],
    url: siteUrl,
    description: "府中市住吉町、中河原駅近くのバー。2026年6月オープン。",
    telephone: "+81-80-5505-4044",
    address: {
      "@type": "PostalAddress",
      postalCode: "183-0034",
      addressRegion: "東京都",
      addressLocality: "府中市",
      streetAddress: "住吉町2丁目17-2 中河原ビル202",
      addressCountry: "JP",
    },
    hasMap: mapUrl,
    sameAs: [instagramUrl],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <header className="header">
        <a className="brand google-store-brand" href="#top" aria-label="府中BAR 3D トップ">{"府中BAR 3D"}</a>
        <nav aria-label="メインナビゲーション">
          <a href="#about">特徴</a><a href="#info">店舗情報</a><a href="#access">アクセス</a><a href="#faq">FAQ</a><a href="#english">English</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero refreshHero"><img className="refreshHeroPhoto" src="/images/refresh-hero.jpg" alt="府中BAR 3Dの店舗写真" width="1179" height="1149" fetchPriority="high" />
          <div className="heroGlow" />
          <p className="eyebrow">NAKAGAWARA · FUCHU · TOKYO</p>
          <h1 className="google-store-title">{"府中BAR 3D"}</h1>
          <p className="lead">中河原の夜に、<br />気軽な一杯を。</p>
          <p className="heroCopy">2026年6月、府中市住吉町にオープン。京王線・中河原駅近くのバーです。</p>
          <div className="actions">
            <a className="primary" href={mapUrl} target="_blank" rel="noopener noreferrer">Googleマップで見る</a>
            <a className="secondary" href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a className="secondary" href="tel:08055054044">電話する</a></div>
          <div className="scrollMark">SCROLL</div>
        </section>

        <section id="about" className="section split">
          <div>
            <p className="kicker">ABOUT</p>
            <h2>仕事帰りも、<br />二軒目も。</h2>
          </div>
          <div className="prose">
            <p>府中BAR 3Dは、東京都府中市住吉町、中河原駅近くにあるバーです。仕事帰りの一杯、友人との飲み会の続き、一人で過ごす夜など、さまざまな場面で立ち寄れるお店として2026年6月にオープンしました。</p>
            <p>営業開始は19:00。最新の営業予定やお知らせは、公式Instagramでご確認いただけます。</p>
          </div>
        </section><figure className="refreshPhotoBand"><img src="/images/refresh-detail.jpg" alt="府中BAR 3Dの料理・店内写真" width="1179" height="1126" loading="lazy" /><figcaption>府中BAR 3D</figcaption></figure>

        <section id="info" className="section dark">
          <p className="kicker">INFORMATION</p>
          <h2>店舗情報</h2>
          <dl className="infoGrid">
            <div><dt>店名</dt><dd>{"府中BAR 3D"}</dd></div>
            <div><dt>業態</dt><dd>バー</dd></div>
            <div><dt>住所</dt><dd>{address}</dd></div>
            <div><dt>電話</dt><dd><a href="tel:08055054044">080-5505-4044</a></dd></div>
            <div><dt>営業開始</dt><dd>19:00<br /><small>終了時刻・営業日は公式情報をご確認ください</small></dd></div>
            <div><dt>公式SNS</dt><dd><a href={instagramUrl} target="_blank" rel="noopener noreferrer">@fuchu.bar3d</a></dd></div>
          </dl>
        </section>

        <section id="access" className="section access">
          <div>
            <p className="kicker">ACCESS</p>
            <h2>中河原駅近く。</h2>
            <p>京王線・中河原駅から、府中市住吉町2丁目へ。中河原ビルの202号室です。正確な経路はGoogleマップでご確認ください。</p>
            <address>{address}</address>
            <a className="textLink" href={mapUrl} target="_blank" rel="noopener noreferrer">ルートを開く →</a>
          </div>
          <div className="mapCard" aria-label="アクセス案内">
            <span>KEIO LINE</span><b>中河原駅</b><i>NAKAGAWARA ST.</i><div className="line" /><strong>3D</strong>
          </div>
        </section>

        <section id="english" className="section english">
          <p className="kicker">ENGLISH GUIDE</p>
          <h2>Fuchu BAR 3D</h2>
          <div className="englishGrid">
            <p>Fuchu BAR 3D is a bar near Nakagawara Station on the Keio Line in Fuchu, Tokyo. It opened in June 2026. The bar is located in Room 202 of the Nakagawara Building.</p>
            <dl>
              <div><dt>Type</dt><dd>Bar</dd></div>
              <div><dt>Address</dt><dd>Nakagawara Bldg. 202, 2-17-2 Sumiyoshi-cho, Fuchu, Tokyo 183-0034</dd></div>
              <div><dt>Opening time</dt><dd>7:00 PM. Please check Instagram or call for closing times and current operating days.</dd></div>
              <div><dt>Phone</dt><dd>080-5505-4044</dd></div>
              <div><dt>Access</dt><dd>Near Nakagawara Station, Keio Line.</dd></div>
            </dl>
          </div>
        </section>

        <section id="faq" className="section">
          <p className="kicker">FAQ</p>
          <h2>よくあるご質問</h2>
          <div className="faqList">
            {faqs.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </section>

        <section className="section searches">
          <details>
            <summary>関連する検索語 / Related searches</summary>
            <div className="tags" lang="ja">{jpTerms.map((x) => <span key={x}>{x}</span>)}</div>
            <div className="tags" lang="en">{enTerms.map((x) => <span key={x}>{x}</span>)}</div>
          </details>
        </section>
      <section className="refreshClosing"><p>府中BAR 3D</p><h2>ご来店の前に。</h2><div><a href="tel:08055054044">080-5505-4044</a></div></section></main>

      <footer>
        <a className="footerLogo google-store-brand" href="#top">{"府中BAR 3D"}</a>
        <div><b>府中BAR 3D</b><p>{address}</p><p><a href="tel:08055054044">080-5505-4044</a></p></div>
        <div className="footerLinks"><a href={mapUrl} target="_blank" rel="noopener noreferrer">Google Maps</a><a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a></div>
        <small>© 2026 府中BAR 3D</small>
      </footer>
    </>
  );
}
