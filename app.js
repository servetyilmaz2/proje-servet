const state = {
  campaigns: [
    { id: 1, name: "Yeni Yıl Kampanyası", description: "Yılbaşı sosyal medya ve etkileşim kampanyası.", goal: "Sosyal medya etkileşimini artırmak", channel: "Instagram", budget: 28500, progress: 68, status: "active", start: "01 Ara" },
    { id: 2, name: "Bahar Etkinlikleri", description: "Üniversite bahar etkinliklerinin tanıtımı.", goal: "Etkinlik katılımını artırmak", channel: "Çoklu kanal", budget: 19000, progress: 42, status: "active", start: "15 Şub" },
    { id: 3, name: "Medya Okur Toplantısı", description: "Basın mensuplarıyla düzenlenecek toplantı.", goal: "Medya ilişkilerini güçlendirmek", channel: "Basın", budget: 12000, progress: 85, status: "active", start: "20 Ara" },
    { id: 4, name: "Topluma Hizmet", description: "Topluluk odaklı gönüllülük kampanyası.", goal: "Gönüllü katılımını artırmak", channel: "LinkedIn", budget: 9000, progress: 100, status: "ended", start: "10 Kas" }
  ],
  pressReleases: [
    { id: 1, title: "Yeni yıl kampanyası başladı", category: "Kampanya", summary: "Yeni yıl döneminde toplulukla etkileşimi artırmayı hedefleyen kampanya başladı.", content: "Kurum, yeni yıl döneminde toplulukla etkileşimi artırmak üzere hazırladığı kampanyayı duyurdu. Kampanya kapsamında sosyal medya içerikleri ve etkinlik bilgilendirmeleri paylaşılacak.", date: "2026-12-14", status: "published", recipients: 6 },
    { id: 2, title: "Bahar etkinlikleri duyuruldu", category: "Etkinlik", summary: "Üniversite bahar döneminde düzenlenecek etkinliklerin ilk takvimi paylaşıldı.", content: "Bahar dönemi boyunca gerçekleştirilecek etkinliklerin ilk takvimi açıklandı. Program ve başvuru ayrıntıları kurumun iletişim kanallarından duyurulacak.", date: "2026-12-11", status: "review", recipients: 0 },
    { id: 3, title: "Gönüllülük programı sonuçlandı", category: "Kurumsal", summary: "Gönüllülük programı dönemi tamamlandı; katılımcılara ve destekçilere teşekkür edildi.", content: "Gönüllülük programı döneminin tamamlandığı bildirildi. Kurum, programa katkı sunan katılımcılara ve paydaşlara teşekkür ederek dönem sonuçlarını paylaştı.", date: "2026-12-05", status: "published", recipients: 9 }
  ],
  mediaContacts: [
    { id: 1, name: "Anadolu Ajansı", type: "Haber Ajansı", city: "Ankara", focus: "Gündem · Eğitim", role: "Haber merkezi", email: "" },
    { id: 2, name: "NTV", type: "Televizyon", city: "İstanbul", focus: "Gündem · Ekonomi", role: "Haber merkezi", email: "" },
    { id: 3, name: "Habertürk", type: "Televizyon", city: "İstanbul", focus: "Toplum · Kültür", role: "Editör masası", email: "" },
    { id: 4, name: "Yerel Gündem", type: "Dijital", city: "Ankara", focus: "Kent · Üniversite", role: "Yerel haberler", email: "" }
  ],
  crises: [
    { id: 1, title: "Etkinlik alanı yorumları", channel: "Instagram", level: "Yüksek", mentions: 184, trend: "↑ %62", score: 86, sentiment: "Olumsuz", status: "Aksiyon gerekli", owner: "Ayşe Çelik", updated: "12 dk önce", summary: "Engelli erişimi ve alan düzenine yönelik artan kullanıcı tepkileri.", actions: ["Olası erişim eksiklerini doğrula", "Etkinlik alanından teknik fotoğraflar iste", "Empati odaklı 30 dakikalık ilk açıklama hazırla"] },
    { id: 2, title: "Erteleme tartışması", channel: "X / Twitter", level: "Orta", mentions: 96, trend: "↑ %28", score: 58, sentiment: "Karışık", status: "Takip ediliyor", owner: "Mert Can", updated: "28 dk önce", summary: "Etkinlik tarihinin ertelenmesiyle ilgili doğrulanmamış bilgiler yayılıyor.", actions: ["Yetkili takvimi doğrula", "Alternatif tarihleri hazırlat", "Tek konuşma noktası oluştur"] },
    { id: 3, title: "Sponsor karşılaştırması", channel: "YouTube", level: "Orta", mentions: 41, trend: "↑ %12", score: 47, sentiment: "Karışık", status: "Takip ediliyor", owner: "Zeynep Kaya", updated: "1 sa önce", summary: "Sponsor markanın önceki iş birlikleriyle karşılaştırılması gündem oldu.", actions: ["Sözleşme kapsamını kontrol et", "Hukuk birimi teyidi al", "Sorular için sık sorulanlar hazırla"] },
    { id: 4, title: "Hava durumu endişesi", channel: "Yerel forum", level: "Düşük", mentions: 18, trend: "↓ %8", score: 24, sentiment: "Nötr", status: "İzleniyor", owner: "Seda Kar", updated: "2 sa önce", summary: "Etkinlik günü olası yağış hakkındaki kullanıcı soruları artmış.", actions: ["Meteoroloji verisini kontrol et", "Alternatif iç mekan planını paylaş", "Güncel bildirimleri düzenli yayınla"] }
  ],
  tasks: [
    { title: "Instagram görselini düzenle", owner: "Zeynep Kaya", due: "Bugün", status: "Devam ediyor" },
    { title: "Basın açıklaması taslağı", owner: "Mert Can", due: "Bugün", status: "Yapılacak" },
    { title: "Sponsor listesini kontrol et", owner: "Ayşe Çelik", due: "Yarın", status: "Devam ediyor" },
    { title: "İçerik takvimini güncelle", owner: "Seda Kar", due: "16 Ara", status: "Yapılacak" },
    { title: "Kampanya raporunu hazırla", owner: "Ayşe Çelik", due: "Tamamlandı", status: "Tamamlandı" }
  ],
  approvals: [
    { title: "Yeni Yıl Instagram Paylaşımı", channel: "Instagram", preview: "Yeni Yıl", author: "Zeynep Kaya" },
    { title: "Bahar Etkinliği Bülteni", channel: "Basın Merkezi", preview: "BASIN", author: "Mert Can" },
    { title: "LinkedIn Kampanya Görseli", channel: "LinkedIn", preview: "LNK", author: "Ayşe Çelik" }
  ],
  monitor: [
    { topic: "Etkinlik alanı erişimi", source: "Instagram", volume: "1.2K", change: "↑ %62", icon: "IG" },
    { topic: "Bahar etkinlikleri ertelendi", source: "X", volume: "862", change: "↑ %28", icon: "X" },
    { topic: "Yeni sponsor açıklaması", source: "Haber", volume: "318", change: "↑ %12", icon: "HB" },
    { topic: "Gönüllülük programı", source: "Instagram", volume: "96", change: "↓ %8", icon: "IG" }
  ],
  influencers: [
    { name: "@ankaracampus", category: "Üniversite · 48K", score: "94%" },
    { name: "@sehretyeniden", category: "Kültür · 72K", score: "89%" },
    { name: "@genciniciatifi", category: "Toplum · 31K", score: "87%" }
  ],
  tasks: [
    { title: "Instagram görselini düzenle", owner: "Zeynep Kaya", due: "Bugün", status: "Devam ediyor" },
    { title: "Basın açıklaması taslağı", owner: "Mert Can", due: "Bugün", status: "Yapılacak" },
    { title: "Sponsor listesini kontrol et", owner: "Ayşe Çelik", due: "Yarın", status: "Devam ediyor" },
    { title: "İçerik takvimini güncelle", owner: "Seda Kar", due: "16 Ara", status: "Yapılacak" },
    { title: "Kampanya raporunu hazırla", owner: "Ayşe Çelik", due: "Tamamlandı", status: "Tamamlandı" }
  ],
  approvals: [
    { title: "Yeni Yıl Instagram Paylaşımı", channel: "Instagram", author: "Zeynep Kaya", preview: "Yeni Yıl" },
    { title: "Bahar Etkinliği Bülteni", channel: "Basın Merkezi", author: "Mert Can", preview: "BASIN" },
    { title: "LinkedIn Kampanya Görseli", channel: "LinkedIn", author: "Ayşe Çelik", preview: "LNK" }
  ]
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function formatCurrency(value) {
  return new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 }).format(value);
}

function renderCampaignCount() {
  const active = state.campaigns.filter((item) => item.status === "active").length;
  $("#campaignCount").textContent = active;
  $("#activeCampaignStat").textContent = active;
  $("#campaignBudgetStat").textContent = formatCurrency(state.campaigns.reduce((total, item) => total + item.budget, 0));
}

function getCampaignStartLabel(campaign) {
  if (!campaign.startDate) return campaign.start;
  return new Date(`${campaign.startDate}T00:00:00`).toLocaleDateString("tr-TR", { day: "2-digit", month: "short" });
}

function getCampaignStatusLabel(status) {
  const labels = {
    active: "Aktif",
    planned: "Planlandı",
    ended: "Tamamlandı",
    cancelled: "İptal edildi",
    failed: "Başarısız oldu"
  };
  return labels[status] || "Bilinmiyor";
}

function renderDashboardCampaigns() {
  const list = $("#dashboardCampaignList");
  list.innerHTML = state.campaigns.filter((item) => item.status === "active").slice(0, 3).map((item) => `
    <div class="mini-campaign">
      <div class="campaign-symbol">${escapeHtml(item.name.charAt(0))}</div>
      <div class="mini-campaign-info"><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(getCampaignStartLabel(item))} · Başlangıç</span></div>
      <div class="progress-track"><i style="width:${item.progress}%"></i></div>
      <b>%${item.progress}</b>
    </div>
  `).join("");
}

function renderCampaignSummary() {
  const totalBudget = state.campaigns.reduce((total, item) => total + item.budget, 0);
  const averageProgress = state.campaigns.length
    ? Math.round(state.campaigns.reduce((total, item) => total + item.progress, 0) / state.campaigns.length)
    : 0;
  const metrics = [
    ["Toplam kampanya", state.campaigns.length, "Tüm kampanyalar"],
    ["Aktif", state.campaigns.filter((item) => item.status === "active").length, "Yürütülüyor"],
    ["Planlanan bütçe", formatCurrency(totalBudget), "Toplam ayrılan kaynak"],
    ["Ortalama ilerleme", `%${averageProgress}`, "Kampanya portföyü"]
  ];
  $("#campaignSummary").innerHTML = metrics.map(([label, value, note]) => `
    <article class="campaign-summary-card">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${note}</small>
    </article>
  `).join("");
}

function renderCampaignCards(filter = $("#campaignFilter").value, search = $("#campaignSearch").value, sort = $("#campaignSort").value) {
  const cards = $("#campaignCards");
  const query = search.trim().toLocaleLowerCase("tr-TR");
  const filtered = state.campaigns.filter((item) =>
    (filter === "all" || item.status === filter) &&
    [item.name, item.description, item.goal, item.channel].some((value) => value.toLocaleLowerCase("tr-TR").includes(query))
  ).sort((first, second) => {
    if (sort === "name") return first.name.localeCompare(second.name, "tr");
    if (sort === "budget") return second.budget - first.budget;
    if (sort === "progress") return second.progress - first.progress;
    return 0;
  });
  cards.innerHTML = filtered.map((item) => `
    <article class="campaign-card">
      <div class="campaign-card-head"><div class="campaign-symbol">${escapeHtml(item.name.charAt(0))}</div><span class="status ${item.status}">${getCampaignStatusLabel(item.status)}</span></div>
      <h3>${escapeHtml(item.name)}</h3>
      <p>${escapeHtml(item.description)}</p>
      <div class="campaign-tags"><span>${escapeHtml(item.channel || "Çoklu kanal")}</span><span>Hedef: ${escapeHtml(item.goal || "Belirtilmedi")}</span></div>
      <div class="campaign-progress-label"><span>Kampanya ilerlemesi</span><strong>%${item.progress}</strong></div>
      <div class="progress-track" role="progressbar" aria-label="${escapeHtml(item.name)} ilerlemesi" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${item.progress}"><i style="width:${item.progress}%"></i></div>
      <div class="campaign-meta"><span>Planlanan bütçe</span><strong>${formatCurrency(item.budget)}</strong></div>
      <div class="campaign-meta campaign-start"><span>Başlangıç</span><time>${escapeHtml(getCampaignStartLabel(item))}</time></div>
      ${item.status === "active" ? `
        <div class="campaign-actions">
          <button class="campaign-action complete" type="button" data-campaign-action="complete" data-campaign-id="${item.id}">Tamamlandı</button>
          <button class="campaign-action cancelled" type="button" data-campaign-action="cancel" data-campaign-id="${item.id}">İptal edildi</button>
          <button class="campaign-action failed" type="button" data-campaign-action="fail" data-campaign-id="${item.id}">Başarısız oldu</button>
        </div>
      ` : `<button class="campaign-action" type="button" data-campaign-action="start" data-campaign-id="${item.id}">${item.status === "planned" ? "Kampanyayı başlat" : "Yeniden başlat"}</button>`}
    </article>
  `).join("") || `<div class="campaign-empty"><strong>Kampanya bulunamadı</strong><p>Arama veya filtre seçimini değiştirip tekrar deneyin.</p></div>`;
}

function renderActivities() {
  const activities = [
    ["ZK", "Zeynep Kaya", "Yeni basın bülteni yükledi", "12 dk"],
    ["MC", "Mert Can", "Instagram içeriğini onayladı", "28 dk"],
    ["AB", "Ayşe B.", "Yeni kriz uyarısı oluşturdu", "1 sa"]
  ];
  $("#activityList").innerHTML = activities.map(([initial, name, action, time]) => `
    <div class="activity-item">
      <div class="activity-avatar">${initial}</div>
      <div class="activity-copy"><strong>${name}</strong><span>${action}</span></div>
      <span class="activity-time">${time}</span>
    </div>
  `).join("");
}

function renderChart(period = 7) {
  const chart = $("#performanceChart");
  const values7 = [38, 52, 46, 68, 59, 77, 88];
  const values30 = [28, 35, 44, 38, 56, 51, 63, 69, 66, 78];
  const values = period === 7 ? values7 : values30;
  const width = 600;
  const height = 112;
  const points = values.map((value, index) => {
    const x = (index / (values.length - 1)) * width;
    const y = height - value;
    return `${x},${y}`;
  }).join(" ");
  chart.innerHTML = `
    <svg class="chart-line" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
      <defs><linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7057d9" stop-opacity=".18"/><stop offset="1" stop-color="#7057d9" stop-opacity="0"/></linearGradient></defs>
      <polygon points="0,112 ${points} ${width},112" fill="url(#areaGradient)"/>
      <polyline points="${points}" fill="none" stroke="#7057d9" stroke-width="3"/>
    </svg>
    <div class="chart-labels">${(period === 7 ? ["Pzt","Sal","Çar","Per","Cum","Cmt","Paz"] : ["1","5","10","15","20","25","30"]).map((label) => `<span>${label}</span>`).join("")}</div>
  `;
  $("#reachValue").textContent = period === 7 ? "284.620" : "892.340";
  $("#reachChange").textContent = period === 7 ? "↑ %18,4" : "↑ %32,1";
}

const calendarState = {
  year: 2026,
  month: 11,
  selectedDay: 14,
  events: {
    "2026-12-14": [
      { time: "09:30", title: "İçerik onay toplantısı", owner: "İletişim ekibi", description: "45 dk" },
      { time: "12:00", title: "Instagram hikaye paylaşımı", owner: "Sosyal medya", description: "Taslak hazır" },
      { time: "15:30", title: "Basın açıklaması", owner: "Medya Merkezi", description: "3 alıcı" }
    ],
    "2026-12-18": [{ time: "11:00", title: "Instagram içerik", owner: "Sosyal medya", description: "Yeni yıl kampanyası" }],
    "2026-12-24": [{ time: "14:00", title: "Sponsor toplantısı", owner: "Kurum iş birliği", description: "Sponsor sunumu" }]
  }
};

function dateKey(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function renderCalendar() {
  const calendar = $("#calendar");
  if (!calendar) return;
  const names = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
  const monthNames = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  const firstDay = new Date(calendarState.year, calendarState.month, 1).getDay();
  const mondayOffset = (firstDay + 6) % 7;
  const daysInMonth = new Date(calendarState.year, calendarState.month + 1, 0).getDate();
  let html = names.map((name) => `<div class="calendar-day-name">${name}</div>`).join("");
  for (let i = 0; i < mondayOffset; i++) html += '<div class="calendar-day outside"></div>';

  for (let day = 1; day <= daysInMonth; day++) {
    const key = dateKey(calendarState.year, calendarState.month, day);
    const events = calendarState.events[key] || [];
    const eventHtml = events.slice(0, 2).map((event) => `<div class="calendar-event"><b>${event.time}</b> ${escapeHtml(event.title)}</div>`).join("");
    const moreHtml = events.length > 2 ? `<div class="calendar-event-more">+${events.length - 2} daha</div>` : "";
    html += `<button type="button" class="calendar-day ${day === calendarState.selectedDay ? "selected" : ""}" data-calendar-day="${day}">
      <b>${day}</b>${eventHtml}${moreHtml}
    </button>`;
  }
  calendar.innerHTML = html;
  $("#calendarPeriod").textContent = `${monthNames[calendarState.month].toUpperCase()} ${calendarState.year}`;
  renderSelectedDay();

  $$("[data-calendar-day]").forEach((button) => button.addEventListener("click", () => {
    calendarState.selectedDay = Number(button.dataset.calendarDay);
    renderCalendar();
  }));
}

function renderSelectedDay() {
  const monthNames = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  const key = dateKey(calendarState.year, calendarState.month, calendarState.selectedDay);
  $("#scheduleDate").textContent = `${calendarState.selectedDay} ${monthNames[calendarState.month].toUpperCase()}`;
  const events = calendarState.events[key] || [];
  $("#todaySchedule").innerHTML = events.length
    ? events.sort((a, b) => a.time.localeCompare(b.time)).map((event) => `
      <div class="schedule-item">
        <time>${event.time}</time>
        <div><strong>${escapeHtml(event.title)}</strong><p>${escapeHtml(event.owner)}${event.description ? ` · ${escapeHtml(event.description)}` : ""}</p></div>
      </div>
    `).join("")
    : '<div class="empty-schedule"><strong>Bu gün için plan yok</strong><p>Yeni bir etkinlik ekleyebilirsiniz.</p></div>';
}

function renderPress() {
  const releaseQuery = $("#releaseSearch").value.trim().toLocaleLowerCase("tr-TR");
  const releaseFilter = $("#releaseFilter").value;
  const releases = state.pressReleases.filter((item) =>
    (releaseFilter === "all" || item.status === releaseFilter) &&
    [item.title, item.category, item.summary, item.content].some((value) => value.toLocaleLowerCase("tr-TR").includes(releaseQuery))
  ).sort((first, second) => second.date.localeCompare(first.date));
  const statusLabels = { draft: "Taslak", review: "Onay bekliyor", published: "Yayınlandı" };
  $("#releaseCount").textContent = `${releases.length} bülten`;
  $("#releaseList").innerHTML = releases.map((item) => {
    const date = new Date(`${item.date}T00:00:00`);
    const day = Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString("tr-TR", { day: "2-digit" });
    const month = Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString("tr-TR", { month: "short" }).replace(".", "").toLocaleUpperCase("tr-TR");
    const nextAction = item.status === "draft" ? "Onaya gönder" : item.status === "review" ? "Yayınla" : "Taslağa al";
    return `
      <article class="release-item">
        <div class="release-date"><b>${day}<br>${month}</b></div>
        <div class="release-copy">
          <div class="release-title-row"><strong>${escapeHtml(item.title)}</strong><span class="release-status ${item.status}">${statusLabels[item.status]}</span></div>
          <p>${escapeHtml(item.summary)}</p>
          <div class="release-meta"><span>${escapeHtml(item.category)}</span><span>${item.recipients ? `${item.recipients} medya kuruluşuna dağıtıldı` : "Dağıtım yapılmadı"}</span></div>
          <details class="release-details"><summary>Bülten metnini görüntüle</summary><p>${escapeHtml(item.content)}</p></details>
          <button class="release-action" type="button" data-release-action="${item.status === "draft" ? "review" : item.status === "review" ? "publish" : "draft"}" data-release-id="${item.id}">${nextAction}</button>
        </div>
      </article>
    `;
  }).join("") || '<div class="press-empty"><strong>Bülten bulunamadı</strong><p>Aramanızı veya durum filtresini değiştirin.</p></div>';

  const mediaQuery = $("#mediaSearch").value.trim().toLocaleLowerCase("tr-TR");
  const contacts = state.mediaContacts.filter((item) =>
    [item.name, item.type, item.city, item.focus, item.role, item.email].some((value) => value.toLocaleLowerCase("tr-TR").includes(mediaQuery))
  );
  $("#mediaList").innerHTML = contacts.map((item) => `
    <article class="media-item">
      <div class="media-logo">${escapeHtml(getInitials(item.name))}</div>
      <div class="media-copy">
        <strong>${escapeHtml(item.name)}</strong>
        <span>${escapeHtml(item.type)} · ${escapeHtml(item.city)}</span>
        <small>${escapeHtml(item.focus)}${item.role ? ` · ${escapeHtml(item.role)}` : ""}</small>
        ${item.email ? `<a href="mailto:${encodeURIComponent(item.email)}">${escapeHtml(item.email)}</a>` : ""}
      </div>
    </article>
  `).join("") || '<div class="press-empty"><strong>Medya kuruluşu bulunamadı</strong><p>Arama ifadenizi değiştirin veya yeni kuruluş ekleyin.</p></div>';

  const counts = {
    total: state.pressReleases.length,
    draft: state.pressReleases.filter((item) => item.status === "draft").length,
    review: state.pressReleases.filter((item) => item.status === "review").length,
    published: state.pressReleases.filter((item) => item.status === "published").length
  };
  $("#pressSummary").innerHTML = [
    ["Toplam bülten", counts.total, "Basın içerikleri"],
    ["Taslak", counts.draft, "Düzenleme aşamasında"],
    ["Onay bekliyor", counts.review, "Yayın öncesi kontrol"],
    ["Medya kuruluşu", state.mediaContacts.length, "İletişim listesi"]
  ].map(([label, value, note]) => `
    <article class="press-summary-card"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>
  `).join("");
}

let selectedCrisisId = 1;

function renderCrises() {
  const table = $("#crisisTable");
  if (!table) return;
  const filter = $("#crisisFilter")?.value || "Tümü";
  const search = ($("#crisisSearch")?.value || "").toLowerCase();
  const sort = $("#crisisSort")?.value || "risk";
  let filtered = state.crises.filter((item) =>
    (filter === "Tümü" || item.level === filter) &&
    (!search || item.title.toLowerCase().includes(search) || item.channel.toLowerCase().includes(search))
  );
  const riskOrder = { "Yüksek": 3, "Orta": 2, "Düşük": 1 };
  filtered = [...filtered].sort((a, b) => {
    if (sort === "mentions") return b.mentions - a.mentions;
    if (sort === "recent") return b.id - a.id;
    return (riskOrder[b.level] || 0) - (riskOrder[a.level] || 0) || b.score - a.score;
  });

  table.innerHTML = filtered.map((item) => `
    <button type="button" class="crisis-list-row ${item.id === selectedCrisisId ? "selected" : ""}" data-crisis-id="${item.id}">
      <span class="crisis-risk-mark ${item.level.toLowerCase()}"></span>
      <span class="crisis-row-main"><b>${escapeHtml(item.title)}</b><small>${escapeHtml(item.channel)} · ${escapeHtml(item.updated)}</small></span>
      <span class="crisis-row-meta"><b>${item.score || item.mentions}</b><small>${item.level} risk</small></span>
    </button>
  `).join("") || '<div class="crisis-empty">Bu filtreye uygun kriz bulunamadı.</div>';

  $$("[data-crisis-id]").forEach((button) => button.addEventListener("click", () => {
    selectedCrisisId = Number(button.dataset.crisisId);
    renderCrises();
  }));
  renderCrisisDetail();
  $("#highRiskCount").textContent = state.crises.filter((item) => item.level === "Yüksek").length;
  $("#mediumRiskCount").textContent = state.crises.filter((item) => item.level === "Orta").length;
  $("#lowRiskCount").textContent = state.crises.filter((item) => item.level === "Düşük").length;
  $("#riskStat").textContent = state.crises.length;
}

function renderCrisisDetail() {
  const detail = $("#crisisDetail");
  if (!detail) return;
  const item = state.crises.find((crisis) => crisis.id === selectedCrisisId) || state.crises[0];
  if (!item) {
    detail.innerHTML = '<div class="crisis-empty-detail">Bir kriz seçin.</div>';
    return;
  }
  detail.innerHTML = `
    <div class="crisis-detail-head">
      <div><p class="panel-kicker">${escapeHtml(item.channel.toUpperCase())} · ${escapeHtml(item.updated)}</p><h2>${escapeHtml(item.title)}</h2></div>
      <span class="risk-badge ${item.level.toLowerCase()}">${item.level} Risk</span>
    </div>
    <p class="crisis-summary-text">${escapeHtml(item.summary)}</p>
    <div class="crisis-metrics">
      <div><span>Risk Puanı</span><strong>${item.score || item.mentions}</strong></div>
      <div><span>Sözü edilen</span><strong>${item.mentions}</strong></div>
      <div><span>Değişim</span><strong>${item.trend}</strong></div>
    </div>
    <div class="crisis-detail-grid">
      <div><span>Duygu</span><b>${escapeHtml(item.sentiment)}</b></div>
      <div><span>Durum</span><b>${escapeHtml(item.status)}</b></div>
      <div><span>Sorumlu</span><b>${escapeHtml(item.owner)}</b></div>
    </div>
    <div class="crisis-actions">
      <h3>Önerilen aksiyonlar</h3>
      ${(item.actions || ["Kaynakları doğrula", "İletişim ekibini bilgilendir", "İlk resmi yanıtı hazırla"]).map((action, index) => `
        <label><input type="checkbox" data-crisis-action="${item.id}-${index}" ${index === 0 ? "" : ""} /><span>${escapeHtml(action)}</span></label>
      `).join("")}
    </div>
  `;
}

function analyzeCrisisText() {
  const text = $("#crisisText").value.trim();
  const scoreBox = $("#riskScore");
  if (!text) {
    scoreBox.className = "risk-score";
    scoreBox.innerHTML = "<span>Metin gerekli</span><strong>--</strong><small>Risk puanı</small>";
    return;
  }

  const lower = text.toLowerCase();
  const negativeWords = ["kötü", "yalan", "rezalet", "korkunç", "bozuk", "şikayet", "boykot", "tehlike", "sorun", "kaçır", "erk", "ertelen"];
  const urgentWords = ["acil", "hemen", "şimdi", "tazminat", "dava", "güvenlik", "salgın", "skandal", "gizlilik"];
  let score = Math.min(100, 10 + text.length / 18);
  negativeWords.forEach((word) => { if (lower.includes(word)) score += 8; });
  urgentWords.forEach((word) => { if (lower.includes(word)) score += 14; });
  if (lower.includes("!") ) score += 5;
  if (lower.includes("?") ) score += 3;
  score = Math.round(Math.min(score, 100));

  const level = score >= 70 ? "high" : score >= 40 ? "medium" : "low";
  const label = level === "high" ? "Yüksek" : level === "medium" ? "Orta" : "Düşük";
  scoreBox.className = `risk-score ${level}`;
  scoreBox.innerHTML = `<span>${label} Risk</span><strong>${score}</strong><small>Risk puanı</small>`;

  const existing = state.crises.find((item) => item.title === "Yerel metin analizi");
  if (existing) existing.mentions = Math.max(existing.mentions, score);
  else state.crises.unshift({
    id: Date.now(),
    title: "Yerel metin analizi",
    channel: "Analiz motoru",
    level: label,
    mentions: score,
    trend: `Puan ${score}`,
    score,
    sentiment: level === "high" ? "Olumsuz" : level === "medium" ? "Karışık" : "Nötr",
    status: "Analiz edildi",
    owner: "Yerel asistan",
    updated: "Şimdi",
    summary: "Girilen metin yerel anahtar kelime ve aciliyet kurallarına göre analiz edildi.",
    actions: ["Metnin kaynağını doğrula", "Ekibi bilgilendir", "Yerel asistan önerilerini incele"]
  });
  if (!existing) selectedCrisisId = state.crises[0].id;
  const analysisResult = $("#analysisResult");
  if (analysisResult) {
    const signals = [
      lower.includes("!") ? "Kesinlik vurgusu" : "Normal ton",
      lower.includes("?") ? "Soru bildiren ifade" : "Açık ifade",
      lower.length > 120 ? "Uzun metin" : "Kısa metin"
    ];
    analysisResult.innerHTML = `<strong>${label} risk · Puan ${score}</strong><span>${signals.join(" · ")}</span>`;
  }
  renderCrises();
}

function renderMonitor(filter = "all", search = "") {
  const trends = state.monitor.filter((item) =>
    (filter === "all" || (filter === "X" ? item.source === "X" : item.source === filter)) &&
    (item.topic.toLowerCase().includes(search.toLowerCase()) || item.source.toLowerCase().includes(search.toLowerCase()))
  );
  $("#trendList").innerHTML = trends.map((item) => `
    <div class="trend-item">
      <div class="trend-icon">${item.icon}</div>
      <div class="trend-copy"><strong>${item.topic}</strong><span>${item.source} · ${item.volume} kaynağa ulaştı</span></div>
      <div class="trend-change">${item.change}</div>
    </div>
  `).join("") || "<p>Aramanızla eşleşen gündem bulunamadı.</p>";

  $("#influencerList").innerHTML = state.influencers.map((item) => `
    <div class="influencer-item">
      <div class="influencer-avatar">${item.name.slice(1,3).toUpperCase()}</div>
      <div class="influencer-copy"><strong>${item.name}</strong><span>${item.category}</span></div>
      <span class="match-score">Uyum ${item.score}</span>
    </div>
  `).join("");
}

function renderTasks() {
  const taskList = $("#taskList");
  if (!taskList) return;
  taskList.innerHTML = `
    <div class="task-row task-header"><b>Görev</b><b>Sorumlu</b><b>Tarih</b><b>Durum</b></div>
    ${state.tasks.map((task) => `
      <div class="task-row">
        <strong>${task.title}</strong><span>${task.owner}</span><span>${task.due}</span>
        <span class="task-status ${task.status.toLowerCase().replaceAll(" ", "-")}">${task.status}</span>
      </div>
    `).join("")}
  `;
  $("#taskTotal").textContent = state.tasks.length;
  $("#taskDoing").textContent = state.tasks.filter((task) => task.status === "Devam ediyor").length;
  $("#taskDone").textContent = state.tasks.filter((task) => task.status === "Tamamlandı").length;
}

function renderApprovals() {
  const approvalGrid = $("#approvalGrid");
  if (!approvalGrid) return;
  approvalGrid.innerHTML = state.approvals.map((item, index) => `
    <article class="approval-card">
      <div class="approval-preview">${item.preview}</div>
      <div class="approval-body">
        <h3>${item.title}</h3>
        <p>${item.channel} · ${item.author}</p>
        <div class="approval-actions"><button class="reject-button${item.title.includes("(Revizyon)") ? " revision-requested" : ""}" data-reject="${index}"${item.title.includes("(Revizyon)") ? " disabled" : ""}>${item.title.includes("(Revizyon)") ? "Revizyon İstendi" : "Revizyon"}</button><button class="approve-button" data-approve="${index}">Onayla</button></div>
      </div>
    </article>
  `).join("") || "<p>Onay bekleyen içerik bulunmuyor.</p>";
  $("#approvalCount").textContent = state.approvals.length;

  $$("[data-approve]").forEach((button) => button.addEventListener("click", () => {
    state.approvals.splice(Number(button.dataset.approve), 1);
    renderApprovals();
  }));
  $$("[data-reject]").forEach((button) => button.addEventListener("click", () => {
    const item = state.approvals[Number(button.dataset.reject)];
    if (!item) return;
    if (!item.title.includes("(Revizyon)")) item.title = `${item.title} (Revizyon)`;
    button.textContent = "Revizyon İstendi";
    button.disabled = true;
    button.classList.add("revision-requested");
    renderApprovals();
  }));
}

function renderReports() {
  $("#reportSummary").innerHTML = `
    <div class="report-metrics">
      <div class="report-metric"><span>Toplam Erişim</span><strong>284K</strong></div>
      <div class="report-metric"><span>Kampanya Sayısı</span><strong>${state.campaigns.length}</strong></div>
      <div class="report-metric"><span>Aktif Bütçe</span><strong>₺68.5K</strong></div>
    </div>
  `;
}

function localAssistantResponse(message) {
  const text = message.toLowerCase();

  if (text.includes("engelli") || text.includes("erişim") || text.includes("alanı")) {
    return "Bu sorun en az 184'ten fazla olumsuz yoruma ulaşan erişilebilirlik odaklı bir kriz örneğidir. Öncelik: 1) Alanın gerçek durumu ve ölçülebilir eksiklikler doğrulanmalı; 2) İlgili birimden 30 dakika içinde durum notu alınmalı; 3) Kullanıcılara empati içeren ve somut çözüm tarihin içeren bir açıklama yapılmalı. Ortak mesaj önerisi: 'Yaşanan erişim sorununun farkındayız; sorunu bugün teknik ekibimizle inceleyip 48 saat içinde uygulanabilir çözüm ve erişim alternatifi paylaşacağız.'";
  }

  if (text.includes("ertele") || text.includes("ertelen") || text.includes("hava") || text.includes("tarih")) {
    return "Buradaki konu bilgi eksikliğine bağlı bir belirsizlik krizidir. Yeni tarih kesinleşmeden spekülasyonlara yanıt vermeyin. Önce yetkili takvimi doğrulayın, alternatif tarihleri hazırlayın ve tek bir kaynakta paylaşılan güncellemeyi kullanın. İlk açıklamada; değişikliğin sebebi, kararın neden alınmadığı/riski, yeni tarih durumu ve etkilenen katılımcılar için çözüm net olmalıdır.";
  }

  if (text.includes("boykot") || text.includes("kampanya") || text.includes("bütçe") || text.includes("para")) {
    return "Boykot veya bütçe tartışmasında hızdan önce doğrulama kritiktir. İddiaların kaynağı, kampanyanın gerçek harcama kalemi ve anlaşmalar tek tek kontrol edilmeli. Kamuya sadece doğrulanmış verilerle yanıt verilmeli. Öncelik sırası: 1) Mali ve hukuk birimi teyidi, 2) kısa gerçekler listesi, 3) etik/şeffaflık taahhüdü, 4) güncellenen paylaşım takvimi.";
  }

  if (text.includes("sponsor") || text.includes("marka") || text.includes("iş birliği")) {
    return "Sponsor veya marka iş birliği krizinde tarafların sorumluluğu ayrıştırılmalıdır. Sözleşme kapsamı, onay veren birim ve medya iddialarının doğruluk oranı incelenmelidir. İnternet açıklamasında kurumun sorumluluğu açıkça sınırlanmalı, aşırı savunmacı dil kullanılmamalı ve bağımsız inceleme veya çözüm süreci sunulmalıdır.";
  }

  if (text.includes("güvenlik") || text.includes("kaza") || text.includes("yaralı") || text.includes("afet")) {
    return "Bu kritik risk kategorisidir: kurumsal iletişimden önce kişilerin güvenliği ve resmi kaynakların doğrulaması önceliklidir. Acil durum ekibi, hukuk ve güvenlik birimleriyle koordinasyon kurun. İlk paylaşımda tahmin yerine teyit edilmiş durum, güvenli bölgeler, yetkili iletişim kanalı ve güncelleme sıklığı belirtilmelidir.";
  }

  if (text.includes("yalan") || text.includes("hile") || text.includes("skandal") || text.includes("sızıntı")) {
    return "Bu tür ciddi iddialarda cevap vermeden önce kanıt, kaynak ve yayılım çapı incelenmelidir. Şu an yapılması gereken: iddianın özeti, deliller, sorumlu birim ve yanıt saati belirlenir. Yanıt dilinde acele eden suçlama yerine doğrulanmış gerçekler, veri güvenliği notu ve bağımsız inceleme taahhüdü kullanılmalıdır.";
  }

  if (text.includes("risk") || text.includes("kriz") || text.includes("değerlendir")) {
    return "Toplam 4 kriz başlığı bulunuyor. En yüksek öncelikli konu Instagram'daki etkinlik alanı yorumlarıdır; takip hacmi 184 olup yükseliş yönündedir. Erteleme tartışması orta, sponsor karşılaştırması orta, hava durumu endişesi düşük risklidir. Önce yüksek riskli konu, sonra doğrulanmamış bilgi kaynakları incelenmelidir.";
  }
  if (text.includes("ilk") || text.includes("adım") || text.includes("müdahale")) {
    return "Önerilen ilk 3 adım: 1) Bilginin doğruluğunu teyit edin. 2) İlgili ekibi bilgilendirip tek bir konuşma noktası oluşturun. 3) Dürüst, kısa ve çözüm odaklı ilk resmi yanıtı yayınlayın.";
  }
  if (text.includes("yorum") || text.includes("etik") || text.includes("şikayet")) {
    return "Bu mesajı olumsuz ama çözüm odaklı görünür. Empati kuran bir yanıt verin; kişisel verileri istemeyin; özel kanala yönlendirin ve yanıt süresini belirtin.";
  }
  if (text.includes("basın") || text.includes("medya")) {
    return "Basın bildirimi için durumun doğrulanmış bilgisi, kurum pozisyonu, etkilenmiş kişiler için çözüm ve iletişim yetkilisi bilgisi yer almalı. Bilinmeyen konu hakkındaki spekülasyonlardan kaçının.";
  }
  return "Bu durum yerel risk analiziyle incelendi. Bütün veriler tarayıcıda tutuluyor; önce doğruluğu, ardından konuşma noktalarını ve hedef kitleyi belirleyin. Daha somut bir yorum, kanal veya krizin başlığı ekleyebilirsiniz.";
}

function switchView(viewName) {
  $$(".view").forEach((view) => view.classList.remove("active"));
  $$(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.view === viewName));
  const view = $(`#${viewName}View`);
  if (view) view.classList.add("active");
  const titles = {
    dashboard: "Günaydın, Ayşe",
    campaigns: "Kampanyalar",
    calendar: "İçerik Takvimi",
    press: "Basın Merkezi",
    crises: "Kriz Takibi",
    tasks: "Görevler",
    approvals: "İçerik Onayı",
    settings: "Ayarlar"
  };
  if (viewName === "dashboard") {
    const savedName = localStorage.getItem("camply-profile-name") || "Ayşe Çelik";
    $("#pageTitle").textContent = `Günaydın, ${savedName.split(/\s+/)[0]}`;
  } else {
    $("#pageTitle").textContent = titles[viewName] || "Pusula";
  }
}

const mobileMenuToggle = $("#mobileMenuToggle");
const mobileMenuBackdrop = $("#mobileMenuBackdrop");
const sidebar = $("#sidebar");

function setMobileMenuOpen(isOpen) {
  sidebar.classList.toggle("open", isOpen);
  mobileMenuBackdrop.classList.toggle("open", isOpen);
  document.body.classList.toggle("mobile-menu-open", isOpen);
  mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
  mobileMenuToggle.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
}

mobileMenuToggle.addEventListener("click", () => setMobileMenuOpen(!sidebar.classList.contains("open")));
mobileMenuBackdrop.addEventListener("click", () => setMobileMenuOpen(false));
window.addEventListener("resize", () => {
  if (!window.matchMedia("(max-width: 760px)").matches) setMobileMenuOpen(false);
});

$$(".nav-item[data-view]").forEach((item) => item.addEventListener("click", () => {
  switchView(item.dataset.view);
  setMobileMenuOpen(false);
}));
$$("[data-view-link]").forEach((button) => button.addEventListener("click", () => switchView(button.dataset.viewLink)));

$("#performancePeriod").addEventListener("change", (event) => renderChart(Number(event.target.value)));
$("#campaignSearch").addEventListener("input", () => renderCampaignCards());
$("#campaignFilter").addEventListener("change", () => renderCampaignCards());
$("#campaignSort").addEventListener("change", () => renderCampaignCards());
$("#campaignCards").addEventListener("click", (event) => {
  const button = event.target.closest("[data-campaign-action]");
  if (!button) return;
  const campaign = state.campaigns.find((item) => item.id === Number(button.dataset.campaignId));
  if (!campaign) return;
  if (button.dataset.campaignAction === "complete") {
    campaign.status = "ended";
    campaign.progress = 100;
  } else if (button.dataset.campaignAction === "cancel") {
    campaign.status = "cancelled";
  } else if (button.dataset.campaignAction === "fail") {
    campaign.status = "failed";
  } else {
    campaign.status = "active";
    campaign.progress = 0;
  }
  renderCampaignCount();
  renderCampaignSummary();
  renderDashboardCampaigns();
  renderCampaignCards();
});

const campaignModal = $("#campaignModal");
$("#newCampaignButton").addEventListener("click", () => campaignModal.classList.add("open"));
$("#closeCampaignModal").addEventListener("click", () => campaignModal.classList.remove("open"));
$("#cancelCampaignModal").addEventListener("click", () => campaignModal.classList.remove("open"));
campaignModal.addEventListener("click", (event) => { if (event.target === campaignModal) campaignModal.classList.remove("open"); });

$("#campaignForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const startDate = data.get("start");
  const startAtMidnight = new Date(`${startDate}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const isPlanned = startAtMidnight > today;
  state.campaigns.unshift({
    id: Date.now(),
    name: data.get("name"),
    description: data.get("description"),
    goal: data.get("goal"),
    channel: data.get("channel"),
    budget: Number(data.get("budget")),
    progress: isPlanned ? 0 : 5,
    status: isPlanned ? "planned" : "active",
    startDate
  });
  event.currentTarget.reset();
  campaignModal.classList.remove("open");
  renderAll();
  switchView("campaigns");
});

function sendChat(message) {
  const chatMessages = $("#chatMessages");
  chatMessages.insertAdjacentHTML("beforeend", `<div class="user-message">${escapeHtml(message)}</div>`);
  setTimeout(() => {
    chatMessages.insertAdjacentHTML("beforeend", `<div class="assistant-message">${localAssistantResponse(message)}</div>`);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 250);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

$("#chatForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#chatInput");
  if (!input.value.trim()) return;
  sendChat(input.value.trim());
  input.value = "";
});

$$("[data-question]").forEach((button) => button.addEventListener("click", () => sendChat(button.dataset.question)));
$("#analyzeButton").addEventListener("click", () => {
  switchView("dashboard");
  sendChat("Yeni kriz sinyallerini analiz et ve önceliklerini sırala.");
  $("#chatInput").focus();
});

const taskModal = $("#taskModal");
const taskForm = $("#taskForm");

$("#newTaskButton")?.addEventListener("click", () => {
  taskModal?.classList.add("open");
  setTimeout(() => taskForm?.elements.title.focus(), 50);
});

$("#closeTaskModal")?.addEventListener("click", () => taskModal.classList.remove("open"));
$("#cancelTaskModal")?.addEventListener("click", () => taskModal.classList.remove("open"));
taskModal?.addEventListener("click", (event) => {
  if (event.target === taskModal) taskModal.classList.remove("open");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    taskModal?.classList.remove("open");
    campaignModal?.classList.remove("open");
    calendarModal?.classList.remove("open");
    $("#releaseModal")?.classList.remove("open");
    $("#mediaContactModal")?.classList.remove("open");
    setMobileMenuOpen(false);
  }
});

taskForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const dueDate = new Date(`${data.get("due")}T00:00:00`);
  const dueLabel = Number.isNaN(dueDate.getTime())
    ? data.get("due")
    : dueDate.toLocaleDateString("tr-TR", { day: "2-digit", month: "short" });

  state.tasks.unshift({
    title: data.get("title").trim(),
    owner: data.get("owner"),
    due: dueLabel,
    status: data.get("status")
  });

  event.currentTarget.reset();
  taskModal.classList.remove("open");
  renderTasks();
});

$("#analyzeTextButton").addEventListener("click", analyzeCrisisText);

$("#crisisSearch")?.addEventListener("input", renderCrises);
$("#crisisFilter")?.addEventListener("change", renderCrises);
$("#crisisSort")?.addEventListener("change", renderCrises);

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("camply-theme", theme);
  const themeColorMeta = $('meta[name="theme-color"]');
  if (themeColorMeta) themeColorMeta.content = theme === "dark" ? "#08090c" : "#f5f6fa";
  const themeSelect = $("#themeSelect");
  if (themeSelect) themeSelect.value = theme;
}

const savedTheme = localStorage.getItem("camply-theme") || "light";
setTheme(savedTheme);

$("#themeToggle")?.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
});

$("#themeSelect")?.addEventListener("change", (event) => setTheme(event.target.value));

function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return parts.slice(0, 2).map((part) => part[0].toUpperCase()).join("") || "AC";
}

function setProfileName(name) {
  const cleanName = name.trim();
  if (!cleanName) return;
  localStorage.setItem("camply-profile-name", cleanName);
  $("#profileName").textContent = cleanName;
  $("#profileAvatar").textContent = getInitials(cleanName);
  $("#profileNameInput").value = cleanName;
  $("#pageTitle").textContent = `Günaydın, ${cleanName.split(/\s+/)[0]}`;
}

const profileNameInput = $("#profileNameInput");
const savedProfileName = localStorage.getItem("camply-profile-name") || "Ayşe Çelik";
setProfileName(savedProfileName);

profileNameInput?.addEventListener("change", (event) => setProfileName(event.target.value));
profileNameInput?.addEventListener("input", (event) => {
  const cleanName = event.target.value.trim();
  if (!cleanName) return;
  $("#profileName").textContent = cleanName;
  $("#profileAvatar").textContent = getInitials(cleanName);
});

$("#notificationButton")?.addEventListener("click", () => {
  switchView("crises");
});

$("#previousMonth")?.addEventListener("click", () => {
  if (calendarState.month === 0) {
    calendarState.month = 11;
    calendarState.year -= 1;
  } else {
    calendarState.month -= 1;
  }
  calendarState.selectedDay = 1;
  renderCalendar();
});

$("#nextMonth")?.addEventListener("click", () => {
  if (calendarState.month === 11) {
    calendarState.month = 0;
    calendarState.year += 1;
  } else {
    calendarState.month += 1;
  }
  calendarState.selectedDay = 1;
  renderCalendar();
});

$("#todayButton")?.addEventListener("click", () => {
  calendarState.year = 2026;
  calendarState.month = 11;
  calendarState.selectedDay = 14;
  renderCalendar();
});

const calendarModal = $("#calendarModal");
const calendarForm = $("#calendarForm");

$("#addCalendarEvent")?.addEventListener("click", () => {
  const month = String(calendarState.month + 1).padStart(2, "0");
  const day = String(calendarState.selectedDay).padStart(2, "0");
  $("#calendarEventDate").value = `${calendarState.year}-${month}-${day}`;
  calendarModal.classList.add("open");
  setTimeout(() => calendarForm.elements.title.focus(), 50);
});

$("#closeCalendarModal")?.addEventListener("click", () => calendarModal.classList.remove("open"));
$("#cancelCalendarModal")?.addEventListener("click", () => calendarModal.classList.remove("open"));
calendarModal?.addEventListener("click", (event) => {
  if (event.target === calendarModal) calendarModal.classList.remove("open");
});

calendarForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const [year, month, day] = data.get("date").split("-").map(Number);
  const key = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  if (!calendarState.events[key]) calendarState.events[key] = [];
  calendarState.events[key].push({
    time: data.get("time"),
    title: data.get("title").trim(),
    owner: data.get("owner").trim() || "İletişim ekibi",
    description: data.get("description").trim()
  });
  calendarState.year = year;
  calendarState.month = month - 1;
  calendarState.selectedDay = day;
  event.currentTarget.reset();
  calendarModal.classList.remove("open");
  renderCalendar();
});

$("#releaseSearch")?.addEventListener("input", renderPress);
$("#releaseFilter")?.addEventListener("change", renderPress);
$("#mediaSearch")?.addEventListener("input", renderPress);

const releaseModal = $("#releaseModal");
const releaseForm = $("#releaseForm");
$("#newReleaseButton")?.addEventListener("click", () => {
  const now = new Date();
  releaseForm.elements.date.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  releaseModal.classList.add("open");
  setTimeout(() => releaseForm.elements.title.focus(), 50);
});
$("#closeReleaseModal")?.addEventListener("click", () => releaseModal.classList.remove("open"));
$("#cancelReleaseModal")?.addEventListener("click", () => releaseModal.classList.remove("open"));
releaseModal?.addEventListener("click", (event) => {
  if (event.target === releaseModal) releaseModal.classList.remove("open");
});
releaseForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  state.pressReleases.unshift({
    id: Date.now(),
    title: data.get("title").trim(),
    category: data.get("category"),
    summary: data.get("summary").trim(),
    content: data.get("content").trim(),
    date: data.get("date"),
    status: data.get("status"),
    recipients: 0
  });
  event.currentTarget.reset();
  releaseModal.classList.remove("open");
  $("#releaseFilter").value = "all";
  $("#releaseSearch").value = "";
  renderPress();
});
$("#releaseList")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-release-action]");
  if (!button) return;
  const release = state.pressReleases.find((item) => item.id === Number(button.dataset.releaseId));
  if (!release) return;
  release.status = button.dataset.releaseAction === "review"
    ? "review"
    : button.dataset.releaseAction === "publish"
      ? "published"
      : "draft";
  renderPress();
});

const mediaContactModal = $("#mediaContactModal");
const mediaContactForm = $("#mediaContactForm");
$("#newMediaContactButton")?.addEventListener("click", () => {
  mediaContactModal.classList.add("open");
  setTimeout(() => mediaContactForm.elements.name.focus(), 50);
});
$("#closeMediaContactModal")?.addEventListener("click", () => mediaContactModal.classList.remove("open"));
$("#cancelMediaContactModal")?.addEventListener("click", () => mediaContactModal.classList.remove("open"));
mediaContactModal?.addEventListener("click", (event) => {
  if (event.target === mediaContactModal) mediaContactModal.classList.remove("open");
});
mediaContactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  state.mediaContacts.unshift({
    id: Date.now(),
    name: data.get("name").trim(),
    type: data.get("type"),
    city: data.get("city").trim(),
    focus: data.get("focus").trim(),
    role: data.get("role").trim(),
    email: data.get("email").trim()
  });
  event.currentTarget.reset();
  mediaContactModal.classList.remove("open");
  $("#mediaSearch").value = "";
  renderPress();
});

function renderAll() {
  renderCampaignCount();
  renderDashboardCampaigns();
  renderCampaignSummary();
  renderCampaignCards();
  renderActivities();
  renderChart();
  renderCalendar();
  renderPress();
  renderCrises();
  renderTasks();
  renderApprovals();
}

renderAll();

const installAppButton = $("#installAppButton");
const installStatus = $("#installStatus");
let deferredInstallPrompt = null;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installAppButton.hidden = false;
  installStatus.textContent = "Pusula cihazına yüklenmeye hazır.";
});

installAppButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  installAppButton.disabled = true;
  try {
    await deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    installStatus.textContent = choice.outcome === "accepted"
      ? "Pusula cihazına yüklendi."
      : "Kurulum iptal edildi. Tarayıcı menüsünden yeniden deneyebilirsin.";
  } catch (error) {
    console.error("Pusula kurulumu başlatılamadı.", error);
    installStatus.textContent = "Kurulum başlatılamadı. Tarayıcı menüsünü kullanarak tekrar dene.";
  } finally {
    deferredInstallPrompt = null;
    installAppButton.hidden = true;
    installAppButton.disabled = false;
  }
});

window.addEventListener("appinstalled", () => {
  installStatus.textContent = "Pusula bu cihaza yüklendi.";
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./service-worker.js")
    .then(() => navigator.serviceWorker.ready)
    .then(() => {
      installStatus.textContent = "Pusula çevrimdışı kullanım için hazır.";
    })
    .catch((error) => {
      console.error("Pusula çevrimdışı desteği etkinleştirilemedi.", error);
      installStatus.textContent = "Kurulum ve çevrimdışı kullanım için HTTPS bağlantısı gerekir.";
    });
} else {
  installStatus.textContent = "Bu tarayıcı uygulama kurulumu veya çevrimdışı kullanımı desteklemiyor.";
}
