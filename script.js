document.addEventListener('DOMContentLoaded', () => {
  // =========================================================
  // 0. DICIONÁRIO DE TRADUÇÕES (JP, PT, EN)
  // =========================================================
  const translations = {
    jp: {
      htmlLang: 'ja',
      pageTitle: 'Fogo de Chon — シュラスカリア',
      nav_cuts: 'お肉の部位',
      nav_house: 'こだわり',
      nav_units: '店舗案内',
      card1_title: '厳選プレミアム部位',
      card1_desc: 'ピッカーニャ、リブアイ、スペアリブを絶妙な焼き加減でご提供。',
      card2_title: '伝統の炭火焼き',
      card2_desc: '厳選された炭と薪が生み出す本格的で香ばしい燻製の風味。',
      card3_title: 'ビュッフェ＆サイド',
      card3_desc: '新鮮なサラダバーと自家製の伝統サイドメニュー。',
      cuts_tag: '自慢の部位',
      cuts_title: '炭火焼きの部位を選ぶ',
      cut_picanha_name: '特選ピッカーニャ（イチボ）',
      cut_picanha_desc: '溢れる肉汁と香ばしく焼き上げた脂の甘み',
      cut_ancho_name: 'ビーフ・アンショ（リブロース）',
      cut_ancho_desc: '濃厚な霜降りととろけるような柔らかさ',
      cut_costela_name: 'フォーゴ・デ・ション スペアリブ',
      cut_costela_desc: '直火で8時間じっくりと焼き上げた逸品',
      cut_fraldinha_name: '炭火ハラミ（フラウジーニャ）',
      cut_fraldinha_desc: '柔らかくあっさりとして旨味たっぷり',
      cut_peito_name: 'ブリスケット（牛肩バラ）',
      cut_peito_desc: '低温でじっくり燻製し、香ばしい表面と柔らかな食感',
      units_tag: 'グローバル展開',
      units_title: '店舗一覧',
      store1_tag: 'ブラジル店',
      store1_addr: 'サンパウロ、Maria Correia 583',
      store2_tag: '日本店',
      store2_addr: '東京都豊島区 564（池袋）',
      store3_tag: 'ポルトガル店',
      store3_addr: 'リスボン、Rua Garrett 112',
      contact_title: 'お問い合わせ・アクセス',
      map_placeholder: 'アクセスマップ',
      back_top: 'トップへ',
      label_phone: 'WhatsApp / 電話:',
      label_hours: '営業時間:',
      label_address: '住所:',
      slides: [
        {
          title: '本場の本格炭火シュラスコ',
          subtitle: '厳選された最高級部位と伝統の直火焼き'
        },
        {
          title: '極上の熟成プレミアムカット',
          subtitle: 'ピッカーニャ、リブロース、8時間じっくり焼いたスペアリブ'
        },
        {
          title: 'テーブルで味わう至福の体験',
          subtitle: '自家製サイドメニューと厳選ドリンク'
        }
      ],
      stores: {
        loja1: {
          hours: '火〜日 • 11:30 〜 23:00',
          address: 'サンパウロ、Maria Correia 583 — ジャルジン地区'
        },
        loja2: {
          hours: '月〜日 • 12:00 〜 24:00',
          address: '東京都豊島区 564 — 池袋'
        },
        loja3: {
          hours: '火〜日 • 12:00 〜 23:30',
          address: 'リスボン、Rua Garrett 112 — シアード地区'
        }
      }
    },

    pt: {
      htmlLang: 'pt-BR',
      pageTitle: 'Fogo de Chon — Churrascaria',
      nav_cuts: 'Cortes',
      nav_house: 'A Casa',
      nav_units: 'Unidades',
      card1_title: 'Cortes Nobres',
      card1_desc: 'Picanha, ancho e costela preparados no ponto exato.',
      card2_title: 'Braseiro Tradicional',
      card2_desc: 'Sabor defumado autêntico com carvão e lenha selecionada.',
      card3_title: 'Buffet & Guarnições',
      card3_desc: 'Acompanhamentos frescos e receitas artesanais da casa.',
      cuts_tag: 'Nossos Cortes',
      cuts_title: 'Escolha o corte na brasa',
      cut_picanha_name: 'Picanha Nobre',
      cut_picanha_desc: 'Suculência e capa de gordura dourada',
      cut_ancho_name: 'Bife Ancho',
      cut_ancho_desc: 'Marmoreio intenso e maciez extrema',
      cut_costela_name: 'Costela Fogo de Chão',
      cut_costela_desc: 'Assada lentamente por 8 horas',
      cut_fraldinha_name: 'Fraldinha na Brasa',
      cut_fraldinha_desc: 'Fibras longas, leve e muito saborosa',
      cut_peito_name: 'Peito Bovino',
      cut_peito_desc: 'Defumação lenta, crosta saborosa e maciez',
      units_tag: 'Presença Internacional',
      units_title: 'Nossas Unidades',
      store1_tag: 'Unidade Brasil',
      store1_addr: 'São Paulo, Maria Correia 583',
      store2_tag: 'Unidade Japão',
      store2_addr: 'Tokyo, Toshima 564',
      store3_tag: 'Unidade Portugal',
      store3_addr: 'Lisboa, Rua Garrett 112',
      contact_title: 'Contato e Localização',
      map_placeholder: 'Mapa da Localização',
      back_top: 'Topo',
      label_phone: 'WhatsApp / Tel:',
      label_hours: 'Horário:',
      label_address: 'Endereço:',
      slides: [
        {
          title: 'O Verdadeiro Churrasco na Brasa',
          subtitle: 'Cortes selecionados e fogo de chão'
        },
        {
          title: 'Cortes Nobres e Maturados',
          subtitle: 'Picanha, ancho, chorizo e costela assada lentamente'
        },
        {
          title: 'Experiência Completa na Mesa',
          subtitle: 'Acompanhamentos artesanais e bebidas selecionadas'
        }
      ],
      stores: {
        loja1: {
          hours: 'Ter a Dom • 11h30 às 23h',
          address: 'São Paulo, Maria Correia 583 — Jardins'
        },
        loja2: {
          hours: 'Seg a Dom • 12h00 às 00h',
          address: 'Tokyo, Toshima 564 — Ikebukuro'
        },
        loja3: {
          hours: 'Ter a Dom • 12h00 às 23h30',
          address: 'Lisboa, Rua Garrett 112 — Chiado'
        }
      }
    },

    en: {
      htmlLang: 'en',
      pageTitle: 'Fogo de Chon — Brazilian Steakhouse',
      nav_cuts: 'Cuts',
      nav_house: 'The House',
      nav_units: 'Locations',
      card1_title: 'Prime Cuts',
      card1_desc: 'Picanha, ribeye, and ribs grilled to perfection.',
      card2_title: 'Traditional Grill',
      card2_desc: 'Authentic smoky flavor with selected charcoal and firewood.',
      card3_title: 'Buffet & Sides',
      card3_desc: 'Fresh side dishes and homemade house recipes.',
      cuts_tag: 'Our Cuts',
      cuts_title: 'Choose your grilled cut',
      cut_picanha_name: 'Prime Picanha',
      cut_picanha_desc: 'Juiciness and golden seared fat cap',
      cut_ancho_name: 'Ribeye Steak',
      cut_ancho_desc: 'Rich marbling and extreme tenderness',
      cut_costela_name: 'Ground-Fire Beef Ribs',
      cut_costela_desc: 'Slow-roasted over embers for 8 hours',
      cut_fraldinha_name: 'Grilled Flap Steak',
      cut_fraldinha_desc: 'Long fibers, light and full of flavor',
      cut_peito_name: 'Beef Brisket',
      cut_peito_desc: 'Slow-smoked, flavorful bark and tender texture',
      units_tag: 'International Presence',
      units_title: 'Our Locations',
      store1_tag: 'Brazil Location',
      store1_addr: 'São Paulo, Maria Correia 583',
      store2_tag: 'Japan Location',
      store2_addr: 'Tokyo, Toshima 564',
      store3_tag: 'Portugal Location',
      store3_addr: 'Lisbon, Rua Garrett 112',
      contact_title: 'Contact & Location',
      map_placeholder: 'Location Map',
      back_top: 'Top',
      label_phone: 'WhatsApp / Phone:',
      label_hours: 'Hours:',
      label_address: 'Address:',
      slides: [
        {
          title: 'The True Charcoal Churrasco',
          subtitle: 'Selected cuts and traditional open-fire grilling'
        },
        {
          title: 'Prime & Aged Cuts',
          subtitle: 'Picanha, ribeye, striploin, and slow-roasted ribs'
        },
        {
          title: 'Complete Table Experience',
          subtitle: 'Artisanal side dishes and curated drinks'
        }
      ],
      stores: {
        loja1: {
          hours: 'Tue to Sun • 11:30 AM to 11:00 PM',
          address: 'São Paulo, Maria Correia 583 — Jardins'
        },
        loja2: {
          hours: 'Mon to Sun • 12:00 PM to 12:00 AM',
          address: 'Tokyo, Toshima 564 — Ikebukuro'
        },
        loja3: {
          hours: 'Tue to Sun • 12:00 PM to 11:30 PM',
          address: 'Lisbon, Rua Garrett 112 — Chiado'
        }
      }
    }
  };

  let currentLang = 'jp';
  let currentStoreKey = 'loja2';

  // =========================================================
  // 1. CARROSSEL HERO (SINCRONIZADO COM A ANIMAÇÃO DO GIF)
  // =========================================================
  const slideConfigs = [
    {
      image: './images/Restaurant Steak GIF by Meating Steakhouse.gif',
      duration: 4700, // Ajuste aqui (em ms) para a duração exata de 1 ciclo do seu GIF
      isGif: true
    },
    {
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1600&q=80',
      duration: 5000,
      isGif: false
    },
    {
      image: './images/images26.jpg',
      duration: 5000,
      isGif: false
    }
  ];

  const heroSection = document.querySelector('.hero-slider');
  const slideTitle = document.querySelector('.slide-content h1');
  const slideSubtitle = document.querySelector('.slide-content p');
  const btnPrev = document.querySelector('.hero-slider .left');
  const btnNext = document.querySelector('.hero-slider .right');

  let currentSlide = 0;
  let autoSlideTimeout;

  function startAutoSlide() {
    clearTimeout(autoSlideTimeout);
    const tempoAtual = slideConfigs[currentSlide].duration || 5000;
    autoSlideTimeout = setTimeout(() => {
      nextSlide();
    }, tempoAtual);
  }

  function renderSlide(index, restartGif = true) {
    if (!heroSection || !slideTitle || !slideSubtitle) return;

    const slideText = translations[currentLang].slides[index];
    const config = slideConfigs[index];

    if (restartGif) {
      const imageUrl = config.isGif
        ? `${config.image}?t=${Date.now()}`
        : config.image;

      heroSection.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)), url('${imageUrl}')`;
      heroSection.style.backgroundSize = 'cover';
      heroSection.style.backgroundPosition = 'center';
      startAutoSlide();
    }

    slideTitle.textContent = slideText.title;
    slideSubtitle.textContent = slideText.subtitle;
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slideConfigs.length;
    renderSlide(currentSlide, true);
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + slideConfigs.length) % slideConfigs.length;
    renderSlide(currentSlide, true);
  }

  if (btnNext && btnPrev) {
    btnNext.addEventListener('click', nextSlide);
    btnPrev.addEventListener('click', prevSlide);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextSlide();
    else if (e.key === 'ArrowLeft') prevSlide();
  });
  // Suporte para arrastar com o dedo (Swipe) no telemóvel
  let touchStartX = 0;
  let touchEndX = 0;

  if (heroSection) {
    heroSection.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    heroSection.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 45) {
        nextSlide(); // Arrastou para a esquerda -> próximo slide
      } else if (touchEndX - touchStartX > 45) {
        prevSlide(); // Arrastou para a direita -> slide anterior
      }
    }, { passive: true });
  }

  // =========================================================
  // 2. INTERAÇÃO ENTRE AS 3 UNIDADES E O MAPA
  // =========================================================
  const storesBase = {
    loja1: {
      phone: '+55 (11) 99999-1111',
      mapEmbed: 'https://www.google.com/maps?q=Jardins+S%C3%A3o+Paulo&output=embed'
    },
    loja2: {
      phone: '+81 03-9999-2222',
      mapEmbed: 'https://www.google.com/maps?q=Ikebukuro+Tokyo&output=embed'
    },
    loja3: {
      phone: '+351 21 999 3333',
      mapEmbed: 'https://www.google.com/maps?q=Rua+Garrett+Chiado+Lisboa&output=embed'
    }
  };

  const store1El = document.querySelector('.store-1');
  const store2El = document.querySelector('.store-2');
  const store3El = document.querySelector('.store-3');
  const contactInfoEl = document.querySelector('.contact-info');
  const contactMapEl = document.querySelector('.contact-map');

  function selectStore(storeKey, updateMap = true) {
    currentStoreKey = storeKey;
    const base = storesBase[storeKey];
    const t = translations[currentLang];
    const storeText = t.stores[storeKey];
    if (!base || !storeText || !contactInfoEl || !contactMapEl) return;

    contactInfoEl.innerHTML = `
      <div class="info-item"><strong>${t.label_phone}</strong> ${base.phone}</div>
      <div class="info-item"><strong>${t.label_hours}</strong> ${storeText.hours}</div>
      <div class="info-item"><strong>${t.label_address}</strong> ${storeText.address}</div>
    `;

    if (updateMap) {
      contactMapEl.innerHTML = `
        <iframe
          src="${base.mapEmbed}"
          width="100%"
          height="100%"
          style="border:0; min-height: 220px;"
          allowfullscreen=""
          loading="lazy">
        </iframe>
      `;
    }
  }

  [
    { el: store1El, key: 'loja1' },
    { el: store2El, key: 'loja2' },
    { el: store3El, key: 'loja3' }
  ].forEach(({ el, key }) => {
    if (el) {
      el.style.cursor = 'pointer';
      el.addEventListener('click', () => {
        selectStore(key, true);
        document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  });

  // =========================================================
  // 3. FUNÇÃO DE TROCA DE IDIOMA
  // =========================================================
  const langButtons = document.querySelectorAll('.lang-btn');

  function setLanguage(lang, isInitial = false) {
    if (!translations[lang]) return;
    currentLang = lang;
    const t = translations[lang];

    document.documentElement.lang = t.htmlLang;
    document.title = t.pageTitle;

    langButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) {
        el.textContent = t[key];
      }
    });

    renderSlide(currentSlide, isInitial);
    selectStore(currentStoreKey, false);
  }

  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      setLanguage(btn.dataset.lang, false);
    });
  });

  // Inicialização padrão em Japonês (JP)
  setLanguage('jp', true);
  selectStore('loja2', true);

  // =========================================================
  // 4. SELETOR DE CORTES (5 RETÂNGULOS -> MOSAICO)
  // =========================================================
  const cutsData = {
    picanha: [
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1743201045017-57d608973dc0?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80'
    ],
    ancho: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGVpyrntlhfqxpWdDPi_amNmzN6vb-7K0TquioRPSTJw&s=10',
      'https://painel-friboi-production.s3.us-east-1.amazonaws.com/desktop_Bife_ancho_com_pure_de_batatas_1_af384227b7_7cdf9d3f40.jpg',
      './images/picanha-nobre.jpg'
    ],
    costela: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQar-OGF4dOG4muMhKcmTkGaeYTCMuk_X_cY-1KRef-Qw&s=10',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg8LghQfGihGis7rghzzgDtIiHD9tXtCeAi_wJ0ks8bmlzZgUms7uD09c&s=10',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLvmsk01VvdjL7_B-k8e7lz55wu3ZWHgBTEwOX0tZA3g&s=10'
    ],
    fraldinha: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBR8xBUXAYS5IG7oZDjoGm5Qujm82w0OOuJcDCvyPwMw&s=10',
      'https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=800&q=80',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgNEXKgBXui10bnrfxAH6vi1gan5Q7QpRbAVFphsZATJl3kFG9QtqAuNI&s=10'
    ],
    peito: [
      'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1504973960431-1c467e159aa4?auto=format&fit=crop&w=800&q=80',
      './images/imagens34.jpg'
    ]
  };

  const cutButtons = document.querySelectorAll('.cut-rect');
  const photo1 = document.getElementById('cut-photo-1');
  const photo2 = document.getElementById('cut-photo-2');
  const photo3 = document.getElementById('cut-photo-3');

  function selectCut(cutKey) {
    const photos = cutsData[cutKey];
    if (!photos || !photo1 || !photo2 || !photo3) return;

    cutButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.cut === cutKey);
    });

    photo1.style.backgroundImage = `url('${photos[0]}')`;
    photo2.style.backgroundImage = `url('${photos[1]}')`;
    photo3.style.backgroundImage = `url('${photos[2]}')`;
  }

  cutButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      selectCut(btn.dataset.cut);
    });
  });

  selectCut('picanha');

  // =========================================================
  // 5. BOTÃO "VOLTAR AO TOPO" FLUTUANTE NA ROLAGEM
  // =========================================================
  const backToTopBtn = document.querySelector('.back-to-top');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});