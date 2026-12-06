const MktApp = (function() {
  'use strict';

  // ===== STATE =====
  let userEmail = '';
  let hasCompany = false;
  let chatFileUploaded = false;
  let lang = 'ar';
  let curTab = 'post';

  const translations = {
    ar: {
      "auth_title": "مرحباً بك",
      "auth_sub": "أدخل بريدك الإلكتروني للمتابعة",
      "auth_email": "البريد الإلكتروني",
      "auth_btn": "الدخول",
      "co_title": "أنشئ شركتك",
      "co_sub": "أدخل بيانات شركتك للبدء",
      "co_email": "البريد الرسمي للشركة",
      "co_web": "الموقع الإلكتروني",
      "co_ind": "المجال",
      "co_ind_ph": "اختر المجال",
      "co_country": "الدولة",
      "co_country_ph": "اختر الدولة",
      "co_role": "دورك في الشركة",
      "co_role_ph": "اختر الدور",
      "co_date": "تاريخ الانضمام",
      "co_btn": "إنشاء الشركة والمتابعة",
      "co_skip": "لديّ شركة مسجلة بالفعل",
      "co_badge_name": "شركتك",
      "post_sub": "ارفع بيانات حملتك المنتهية للحصول على تحليل شامل وتوصيات",
      "upload_title": "ارفع ملف البيانات",
      "upload_sub": "CSV أو Excel — بيانات الحملة المنتهية",
      "upload_btn": "اختر ملفاً",
      "rec_loading": "جاري تحليل الحملة...",
      "rec_title_post": "توصيات النظام — Post-Campaign",
      "ongoing_sub": "ارفع بيانات حملتك الجارية للحصول على تحليل فوري",
      "on_upload_title": "ارفع ملف البيانات الجارية",
      "on_upload_sub": "CSV أو Excel — بيانات الحملة النشطة حالياً",
      "rec_title_on": "توصيات النظام — Ongoing Campaign",
      "pre_sub": "أدخل تفاصيل حملتك القادمة واحصل على توصيات مدعومة بالذكاء الاصطناعي",
      "pre_plat": "المنصة",
      "pre_plat_ph": "اختر المنصة",
      "pre_int": "الاهتمام (Interest)",
      "pre_int_ph": "اختر الاهتمام",
      "pre_obj": "الهدف (Objective)",
      "pre_obj_ph": "اختر الهدف",
      "pre_gen": "الجنس",
      "pre_gen_ph": "اختر الجنس",
      "pre_age": "الفئة العمرية",
      "pre_age_ph": "اختر الفئة",
      "pre_dur": "مدة الحملة (أيام)",
      "pre_budg": "الميزانية الإجمالية (USD)",
      "pre_btn": "الحصول على التوصيات",
      "pre_loading": "جاري تحليل بياناتك...",
      "rec_title_pre": "توصيات النظام — Pre-Campaign",
      "chat_file": "ارفع ملف أولاً لتفعيل المحادثة — <span>اختر ملف</span>",
      "chat_welcome": "مرحباً! أنا مساعد Flowera الذكي. ارفع ملفاً أولاً ثم اسألني عن حملاتك التسويقية وسأساعدك في تحليلها.",
      "qr1": "ما أفضل حملة لديّ؟",
      "qr2": "حلل أداء الحملات",
      "qr3": "توصيات للحملة القادمة",
      "chat_ph": "اسأل عن حملاتك التسويقية...",
      "err_email": "أدخل بريداً إلكترونياً صحيحاً",
      "err_fields": "أكمل جميع الحقول المطلوبة",
      "co_fallback": "شركتي",
      "chat_up_err": "ارفع ملفاً أولاً لتفعيل المحادثة",
      "chat_wait": "جاري تحليل سؤالك استناداً إلى البيانات المرفوعة... سأزودك بالإجابة فور ربط الـ API.",
      "chat_done_p1": "تم تحميل الملف <b>",
      "chat_done_p2": "</b> بنجاح. الآن يمكنني تحليل بياناتك. اسألني أي شيء عن حملاتك!",
      "chat_upload_done": "<span class=\"done\"><span>{file} — تم تحميله. يمكنك الآن البدء في المحادثة</span></span>",
      "day": "يوم",
      "days": "أيام",
      "llm_title": "ملخص الذكاء الاصطناعي",
      "llm_placeholder": "سيتم عرض تحليل الذكاء الاصطناعي هنا بناءً على بياناتك...",
      "ai_summary_toggle": "تفعيل ملخص الذكاء الاصطناعي (AI Summary)",
      "btn_reset": "تحليل ملف جديد",
      "btn_reset_pre": "تخطيط حملة جديدة"
    },
    en: {
      "auth_title": "Welcome",
      "auth_sub": "Enter your email to continue",
      "auth_email": "Email Address",
      "auth_btn": "Login",
      "co_title": "Create Your Company",
      "co_sub": "Enter your company details to start",
      "co_email": "Official Company Email",
      "co_web": "Website",
      "co_ind": "Industry",
      "co_ind_ph": "Select Industry",
      "co_country": "Country",
      "co_country_ph": "Select Country",
      "co_role": "Your Role in the Company",
      "co_role_ph": "Select Role",
      "co_date": "Joining Date",
      "co_btn": "Create Company & Continue",
      "co_skip": "I already have a registered company",
      "co_badge_name": "Your Company",
      "post_sub": "Upload your completed campaign data for comprehensive analysis and recommendations",
      "upload_title": "Upload Data File",
      "upload_sub": "CSV or Excel — Completed Campaign Data",
      "upload_btn": "Choose File",
      "rec_loading": "Analyzing campaign...",
      "rec_title_post": "System Recommendations — Post-Campaign",
      "ongoing_sub": "Upload your ongoing campaign data for instant analysis",
      "on_upload_title": "Upload Ongoing Data File",
      "on_upload_sub": "CSV or Excel — Currently active campaign data",
      "rec_title_on": "System Recommendations — Ongoing Campaign",
      "pre_sub": "Enter your upcoming campaign details and get AI-powered recommendations",
      "pre_plat": "Platform",
      "pre_plat_ph": "Select Platform",
      "pre_int": "Interest",
      "pre_int_ph": "Select Interest",
      "pre_obj": "Objective",
      "pre_obj_ph": "Select Objective",
      "pre_gen": "Gender",
      "pre_gen_ph": "Select Gender",
      "pre_age": "Age Group",
      "pre_age_ph": "Select Age Group",
      "pre_dur": "Campaign Duration (Days)",
      "pre_budg": "Total Budget (USD)",
      "pre_btn": "Get Recommendations",
      "pre_loading": "Analyzing your data...",
      "rec_title_pre": "System Recommendations — Pre-Campaign",
      "chat_file": "Upload a file first to enable chat — <span>Choose file</span>",
      "chat_welcome": "Hello! I'm your smart Flowera assistant. Upload a file first, then ask me about your marketing campaigns and I'll help you analyze them.",
      "qr1": "What is my best campaign?",
      "qr2": "Analyze campaigns performance",
      "qr3": "Recommendations for next campaign",
      "chat_ph": "Ask about your marketing campaigns...",
      "err_email": "Enter a valid email address",
      "err_fields": "Complete all required fields",
      "co_fallback": "My Company",
      "chat_up_err": "Upload a file first to enable chat",
      "chat_wait": "Analyzing your question based on the uploaded data... I will provide the answer once the API is connected.",
      "chat_done_p1": "The file <b>",
      "chat_done_p2": "</b> was uploaded successfully. I can now analyze your data. Ask me anything about your campaigns!",
      "chat_upload_done": "<span class=\"done\"><span>{file} — Uploaded. You can now start chatting</span></span>",
      "day": "Day",
      "days": "Days",
      "llm_title": "AI Summary",
      "llm_placeholder": "AI analysis will be displayed here based on your data...",
      "ai_summary_toggle": "Enable AI Summary",
      "btn_reset": "Analyze New File",
      "btn_reset_pre": "Plan New Campaign"
    }
  };

  const mockRecs = [
    {id:'CAMP000001', name:'Aura Align — Product Launch Instagram', score:0.9624, status:'successful'},
    {id:'CAMP000002', name:'Summer Boost — Facebook E-commerce', score:0.8870, status:'successful'},
    {id:'CAMP000003', name:'Health First — Awareness Drive', score:0.8130, status:'successful'},
    {id:'CAMP000004', name:'Tech Wave — App Install TikTok', score:0.7440, status:'successful'},
    {id:'CAMP000005', name:'Travel Dreams — Lead Gen', score:0.4120, status:'failed'},
    {id:'CAMP000006', name:'Beauty Glow — Engagement', score:0.3890, status:'failed'},
  ];

  const mockOngoingData = {
    "session_id": "c97e1d24-197f-4535-9000-df44bedd7287",
    "weights": { "performance": 1, "pace": 0, "potential": 0, "explained_variance": 1 },
    "results": [
      { "campaign_id": "CAMP_000001", "Campaign_Name": "aura_product_launch_Instagram", "final_score": 0.93, "decision": "KEEP", "expected_final_roi": 7.974 },
      { "campaign_id": "CAMP_000002", "Campaign_Name": "hearth_market_expansio_Facebook", "final_score": 0.667, "decision": "OPTIMIZE", "expected_final_roi": 7.974 },
      { "campaign_id": "CAMP_000003", "Campaign_Name": "cyber_product_launch_Instagram", "final_score": 0.5, "decision": "OPTIMIZE", "expected_final_roi": 0.91 },
      { "campaign_id": "CAMP_000004", "Campaign_Name": "well_increase_sales_Pinterest", "final_score": 0.071, "decision": "STOP", "expected_final_roi": 1.566 }
    ],
    "summary": {
      "total_campaigns": 4,
      "keep": 1,
      "optimize": 2,
      "stop": 1,
      "avg_score": 0.542,
      "avg_expected_final_roi": 4.606
    },
    "inflight_summary": "Based on our analysis, the main performance issues with our in-flight marketing campaigns are that nearly half of them are underperforming and one is not meeting its goals at all.\n\nThe average performance score is below the midpoint, indicating that there's significant room for improvement. While the expected final return on investment is positive, we can still enhance overall campaign efficiency.\n\nTo address these issues, I recommend the following optimization actions:\n\n1. For the campaign that should be stopped, immediately pause it to avoid further investment and allocate those resources to better-performing campaigns.\n2. For the two campaigns that require optimization, revisit their targeting strategies and ad creative to better resonate with our target audience.\n3. For the campaign that's performing well, consider scaling it up to maximize its impact and return on investment."
  };

  const dashData = { post: null, ongoing: null };

  // ===== HELPER & UI FUNCTIONS =====
  function showToast(msg) {
    const t = document.getElementById('mkt-toast');
    if (t) {
      t.textContent = msg; t.classList.add('show');
      setTimeout(() => t.classList.remove('show'), 2400);
    }
  }

  function doAuth() {
    const email = document.getElementById('auth-email').value.trim();
    if (!email || !email.includes('@')) { showToast(translations[lang].err_email); return; }
    userEmail = email;
    const initials = email.charAt(0).toUpperCase();
    document.getElementById('user-avatar').textContent = initials;

    const wrapper = document.getElementById('auth-wrapper');
    wrapper.style.display = 'none';
    if (!hasCompany) {
      document.getElementById('company-form-wrapper').style.display = 'flex';
    } else {
      goMain();
    }
  }

  function createCompany() {
    const email = document.getElementById('co-email').value.trim();
    const website = document.getElementById('co-website').value.trim();
    const industry = document.getElementById('co-industry').value;
    const country = document.getElementById('co-country').value;
    const role = document.getElementById('co-role').value;
    if (!email || !industry || !country || !role) { showToast(translations[lang].err_fields); return; }

    const domain = website ? website.replace(/https?:\/\//,'').split('/')[0] : email.split('@')[1];
    const name = domain ? domain.split('.')[0].charAt(0).toUpperCase() + domain.split('.')[0].slice(1) : translations[lang].co_fallback;
    document.getElementById('co-logo-badge').textContent = name.charAt(0).toUpperCase();
    document.getElementById('co-name-badge').textContent = name;
    document.getElementById('co-name-badge').removeAttribute('data-i18n');
    document.getElementById('co-domain-badge').textContent = domain || email;

    hasCompany = true;
    document.getElementById('company-form-wrapper').style.display = 'none';
    goMain();
  }

  function skipCompany() {
    hasCompany = true;
    document.getElementById('company-form-wrapper').style.display = 'none';
    goMain();
  }

  function goMain() {
    const app = document.getElementById('app-layout');
    app.style.display = 'flex';
    setTimeout(() => app.style.opacity = '1', 10);
  }

  function goTab(tab) {
    if (curTab === tab) return;
    const prev = document.getElementById('screen-' + curTab);
    const next = document.getElementById('screen-' + tab);
    if (prev) { prev.classList.remove('active'); prev.classList.add('exit'); setTimeout(() => prev.classList.remove('exit'), 300); }
    if (next) { next.classList.add('active'); }
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const nb = document.getElementById('nav-' + tab);
    if (nb) nb.classList.add('active');
    curTab = tab;
  }

  function goToLanding() {
    window.location.href = '../index.html';
  }

  // ===== FILE UPLOAD & RECS =====
  function triggerUpload(id) {
    document.getElementById(id).click();
  }

  function handleFileUpload(input, type) {
    if (!input.files.length) return;
    const file = input.files[0];
    const zone = document.getElementById(type + '-upload-zone');
    const title = document.getElementById(type + '-upload-title');

    zone.classList.add('has-file');
    title.textContent = file.name;
    title.removeAttribute('data-i18n');
    zone.onclick = null;

    const results = document.getElementById(type + '-results');
    results.classList.add('show');

    const wantAI = document.getElementById(type + '-ai-summary').checked;
    const llmCard = document.getElementById(type + '-llm-card');
    if (llmCard) llmCard.style.display = wantAI ? 'block' : 'none';

    renderNativeDashboard(type);
    const recLoading = document.getElementById(type + '-rec-loading');
    if (recLoading) recLoading.classList.add('show');

    const isCSV = file.name.toLowerCase().endsWith('.csv');
    if (isCSV) {
      const reader = new FileReader();
      reader.onload = function(e) {
        const csvText = e.target.result;
        renderDashboardFromData(type, csvText);
        setTimeout(() => {
          if (recLoading) recLoading.classList.remove('show');
          if (type === 'ongoing') renderOngoingData(mockOngoingData);
          else renderRecs(type + '-rec-grid', mockRecs);
        }, 400);
      };
      reader.readAsText(file);
    } else {
      setTimeout(() => {
        if (recLoading) recLoading.classList.remove('show');
        if (type === 'ongoing') renderOngoingData(mockOngoingData);
        else renderRecs(type + '-rec-grid', mockRecs);
      }, 1800);
    }
  }

  function renderRecs(gridId, recs) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    grid.innerHTML = recs.map(r => {
      const pct = Math.round(r.score * 100);
      const isSuccess = r.status === 'successful';
      const fillClass = isSuccess ? 'rec-score-fill-success' : 'rec-score-fill-failed';
      const cardClass = isSuccess ? 'success' : 'failed';
      const scoreColor = isSuccess ? 'var(--mint)' : 'var(--red)';
      const statusTxt = isSuccess ? (lang === 'ar' ? 'ناجحة' : 'Successful') : (lang === 'ar' ? 'فاشلة' : 'Failed');
      return `<div class="rec-card ${cardClass}">
        <div class="rec-id">${r.id}</div>
        <div class="rec-name">${r.name}</div>
        <div class="rec-score-row">
          <div class="rec-score-bar-bg"><div class="rec-score-bar-fill ${fillClass}" style="width:${pct}%"></div></div>
          <div class="rec-score-val" style="color:${scoreColor}">${(r.score*100).toFixed(1)}%</div>
        </div>
        <div><span class="pill ${isSuccess?'pill-mint':'pill-red'}">${statusTxt}</span></div>
      </div>`;
    }).join('');
  }

  function resetTab(type) {
    const results = document.getElementById(type + '-results');
    if (results) results.classList.remove('show');

    if (type === 'post' || type === 'ongoing') {
      const zone = document.getElementById(type + '-upload-zone');
      if (zone) {
        zone.classList.remove('has-file');
        zone.onclick = () => triggerUpload(type + '-file');
      }
      const title = document.getElementById(type + '-upload-title');
      if (title) {
        const key = type === 'post' ? 'upload_title' : 'on_upload_title';
        title.setAttribute('data-i18n', key);
        title.textContent = translations[lang][key];
      }
      const fileInp = document.getElementById(type + '-file');
      if (fileInp) fileInp.value = '';
    } else if (type === 'pre') {
      document.getElementById('pre-platform').value = '';
      document.getElementById('pre-interest').value = '';
      document.getElementById('pre-objective').value = '';
      document.getElementById('pre-gender').value = '';
      document.getElementById('pre-age').value = '';
      document.getElementById('pre-duration').value = '30';
      updateDuration(30);
      document.getElementById('pre-budget').value = '5000';
      document.getElementById('pre-budget-val').textContent = '$5,000';
    }
    document.getElementById('screen-' + type).scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ===== ONGOING RENDERING =====
  function renderOngoingData(data) {
    const llmText = document.getElementById('ongoing-llm-text');
    if (llmText) llmText.innerHTML = data.inflight_summary.replace(/\n/g, '<br>');

    const statsContainer = document.getElementById('ongoing-summary-stats');
    if (statsContainer) {
      const txtTotal = lang === 'ar' ? 'إجمالي الحملات' : 'Total Campaigns';
      const txtKeep = lang === 'ar' ? 'استمرار' : 'Keep';
      const txtOpt = lang === 'ar' ? 'تحسين' : 'Optimize';
      const txtStop = lang === 'ar' ? 'إيقاف' : 'Stop';

      statsContainer.innerHTML = `
        <div class="qs-card c-blue"><div class="qs-label">${txtTotal}</div><div class="qs-val">${data.summary.total_campaigns}</div></div>
        <div class="qs-card c-mint"><div class="qs-label">${txtKeep}</div><div class="qs-val">${data.summary.keep}</div></div>
        <div class="qs-card c-rose"><div class="qs-label">${txtOpt}</div><div class="qs-val">${data.summary.optimize}</div></div>
        <div class="qs-card c-red"><div class="qs-label">${txtStop}</div><div class="qs-val">${data.summary.stop}</div></div>
      `;
    }

    const grid = document.getElementById('ongoing-rec-grid');
    if (!grid) return;
    grid.innerHTML = data.results.map(r => {
      const pct = Math.round(r.final_score * 100);
      let cardClass = '', scoreColor = '', pillClass = '', decisionTxt = r.decision;

      if (r.decision === 'KEEP') { cardClass = 'success'; scoreColor = 'var(--mint)'; pillClass = 'pill-mint'; decisionTxt = lang === 'ar' ? 'استمرار (Keep)' : 'Keep'; }
      else if (r.decision === 'OPTIMIZE') { cardClass = 'warning'; scoreColor = 'var(--rose)'; pillClass = 'pill-rose'; decisionTxt = lang === 'ar' ? 'تحسين (Optimize)' : 'Optimize'; }
      else { cardClass = 'failed'; scoreColor = 'var(--red)'; pillClass = 'pill-red'; decisionTxt = lang === 'ar' ? 'إيقاف (Stop)' : 'Stop'; }

      const nameStr = r.Campaign_Name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

      return `<div class="rec-card ${cardClass}">
        <div class="rec-id">${r.campaign_id}</div>
        <div class="rec-name" style="word-break: break-word;">${nameStr}</div>
        <div class="rec-score-row" style="margin-top:8px">
          <div class="rec-score-bar-bg"><div class="rec-score-bar-fill" style="width:${pct}%; background:${scoreColor}"></div></div>
          <div class="rec-score-val" style="color:${scoreColor}">${(r.final_score*100).toFixed(1)}%</div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">
          <span class="pill ${pillClass}">${decisionTxt}</span>
          <span style="font-size:12px;color:var(--text3);font-family:var(--font-en); font-weight: 500">ROI: ${r.expected_final_roi.toFixed(2)}</span>
        </div>
      </div>`;
    }).join('');
  }

  // ===== PRE-CAMPAIGN =====
  function runPreCampaign() {
    const platform = document.getElementById('pre-platform').value;
    const interest = document.getElementById('pre-interest').value;
    const objective = document.getElementById('pre-objective').value;
    const gender = document.getElementById('pre-gender').value;
    const age = document.getElementById('pre-age').value;
    if (!platform || !interest || !objective || !gender || !age) {
      showToast(translations[lang].err_fields);
      return;
    }

    const results = document.getElementById('pre-results');
    results.classList.add('show');

    const wantAI = document.getElementById('pre-ai-summary').checked;
    const llmCard = document.getElementById('pre-llm-card');
    if (llmCard) llmCard.style.display = wantAI ? 'block' : 'none';

    const loading = document.getElementById('pre-rec-loading');
    loading.classList.add('show');
    setTimeout(() => {
      loading.classList.remove('show');
      renderRecs('pre-rec-grid', mockRecs);
      results.scrollIntoView({behavior:'smooth', block:'start'});
    }, 2400);
  }

  function updateDuration(val) {
    const el = document.getElementById('pre-duration-val');
    if (el) el.textContent = val + ' ' + (lang === 'ar' ? translations[lang].day : translations[lang].days);
  }

  // ===== CHAT =====
  function handleChatFileUpload(input) {
    if (!input.files.length) return;
    chatFileUploaded = true;
    const bar = document.getElementById('chat-file-bar');
    bar.classList.add('uploaded');
    const filename = input.files[0].name;
    bar.setAttribute('data-uploaded-file', filename);
    bar.querySelector('.chat-file-txt').innerHTML = translations[lang].chat_upload_done.replace('{file}', filename);
    bar.onclick = null;
    addMsg('bot', `${translations[lang].chat_done_p1}${filename}${translations[lang].chat_done_p2}`);
  }

  const chatReplies = {
    ar: {
      0: 'بناءً على البيانات، أفضل حملة لديك هي <b>Aura Align — Product Launch Instagram</b> بـ Success Score يبلغ 96.2%. هذه الحملة حققت نتائج استثنائية في الوعي بالعلامة التجارية.',
      1: 'تحليل الحملات يُظهر أن 75% من حملاتك ناجحة. المنصات الأعلى أداءً هي Instagram وFacebook. الحملات التي تستهدف النساء في فئة 25-34 تُحقق أعلى معدل تحويل.',
      2: 'للحملة القادمة، أنصح بـ:<br>• المنصة: Instagram<br>• الاهتمام: Health أو Beauty<br>• الهدف: Brand Awareness<br>• الجمهور: Female 25-34<br>• الميزانية المثالية: $3,000-$7,000',
    },
    en: {
      0: 'Based on the data, your best campaign is <b>Aura Align — Product Launch Instagram</b> with a Success Score of 96.2%. This campaign achieved exceptional results in Brand Awareness.',
      1: 'Campaign analysis shows that 75% of your campaigns are successful. Top performing platforms are Instagram and Facebook. Campaigns targeting women aged 25-34 achieve the highest conversion rate.',
      2: 'For the next campaign, I recommend:<br>• Platform: Instagram<br>• Interest: Health or Beauty<br>• Objective: Brand Awareness<br>• Audience: Female 25-34<br>• Ideal Budget: $3,000-$7,000',
    }
  };

  function sendQuick(i) {
    if (!chatFileUploaded) { showToast(translations[lang].chat_up_err); return; }
    const qrKeys = ['qr1', 'qr2', 'qr3'];
    addMsg('user', translations[lang][qrKeys[i]]);
    addTyping();
    setTimeout(() => { removeTyping(); addMsg('bot', chatReplies[lang][i]); }, 1200);
  }

  function sendChat() {
    const inp = document.getElementById('chatIn');
    const txt = inp.value.trim();
    if (!txt) return;
    if (!chatFileUploaded) { showToast(translations[lang].chat_up_err); return; }
    inp.value = '';
    addMsg('user', txt);
    addTyping();
    setTimeout(() => { removeTyping(); addMsg('bot', translations[lang].chat_wait); }, 1200);
  }

  let typingEl = null;
  function addMsg(role, html) {
    const body = document.getElementById('chatBody');
    const d = document.createElement('div'); d.className = 'msg ' + role;
    const av = document.createElement('div'); av.className = 'msg-mini-av'; av.textContent = role === 'bot' ? 'F' : (userEmail.charAt(0).toUpperCase() || 'U');
    const b = document.createElement('div'); b.className = 'msg-bbl'; b.innerHTML = html;
    if (role === 'user') { d.appendChild(av); d.insertBefore(b, av); } else { d.appendChild(av); d.appendChild(b); }
    body.appendChild(d); body.scrollTop = body.scrollHeight;
  }

  function addTyping() {
    const body = document.getElementById('chatBody');
    typingEl = document.createElement('div'); typingEl.className = 'msg bot';
    typingEl.innerHTML = '<div class="msg-mini-av">F</div><div class="msg-bbl"><div class="typing-dots"><span></span><span></span><span></span></div></div>';
    body.appendChild(typingEl); body.scrollTop = body.scrollHeight;
  }

  function removeTyping() { if (typingEl) { typingEl.remove(); typingEl = null; } }

  // ===== LANGUAGE =====
  function setLang(l) {
    lang = l;
    const isAr = l === 'ar';
    document.documentElement.lang = l;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.getElementById('btnAr').className = 'lang-btn' + (isAr ? ' active' : '');
    document.getElementById('btnEn').className = 'lang-btn' + (!isAr ? ' active' : '');
    document.body.style.fontFamily = isAr ? 'var(--font-ar)' : 'var(--font-en)';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[l][key]) { el.innerHTML = translations[l][key]; }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (translations[l][key]) { el.placeholder = translations[l][key]; }
    });

    updateDuration(document.getElementById('pre-duration').value);

    const chatBar = document.getElementById('chat-file-bar');
    if (chatBar && chatFileUploaded) {
       const file = chatBar.getAttribute('data-uploaded-file');
       if (file) {
         chatBar.querySelector('.chat-file-txt').innerHTML = translations[l].chat_upload_done.replace('{file}', file);
       }
    }

    if (document.getElementById('post-results').classList.contains('show')) renderRecs('post-rec-grid', mockRecs);
    if (document.getElementById('ongoing-results').classList.contains('show')) renderOngoingData(mockOngoingData);
  }

  // ===== CSV & DASHBOARD LOGIC =====
  function parseCSV(text) {
    const lines = text.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
    const rows = [];
    for (let i = 1; i < lines.length; i++) {
      if (!lines[i].trim()) continue;
      const vals = lines[i].match(/(".*?"|[^,]+|(?<=,)(?=,)|(?<=,)$|^(?=,))/g) || lines[i].split(',');
      const row = {};
      headers.forEach((h, idx) => {
        let v = (vals[idx] || '').toString().trim().replace(/^"|"$/g, '');
        row[h] = v;
      });
      rows.push(row);
    }
    return { headers, rows };
  }

  function fmtNum(n) {
    n = parseFloat(n) || 0;
    if (Math.abs(n) >= 1e9) return '$' + (n/1e9).toFixed(1) + 'B';
    if (Math.abs(n) >= 1e6) return '$' + (n/1e6).toFixed(1) + 'M';
    if (Math.abs(n) >= 1e3) return '$' + (n/1e3).toFixed(1) + 'K';
    return '$' + n.toFixed(0);
  }

  function fmtRaw(n) { return fmtNum(n).replace('$',''); }

  function findCol(headers, candidates) {
    for (const c of candidates) {
      const found = headers.find(h => h.toLowerCase().replace(/[_ ]/g,'') === c.toLowerCase().replace(/[_ ]/g,''));
      if (found) return found;
    }
    return null;
  }

  function groupBy(rows, key, aggs) {
    const map = {};
    rows.forEach(r => {
      const k = r[key] || 'Unknown';
      if (!map[k]) { map[k] = { _count: 0 }; Object.keys(aggs).forEach(a => map[k][a] = 0); }
      map[k]._count++;
      Object.keys(aggs).forEach(a => {
        const col = aggs[a].col;
        const fn = aggs[a].fn;
        const v = parseFloat(r[col]) || 0;
        if (fn === 'sum') map[k][a] += v;
        else if (fn === 'mean') map[k][a] += v;
      });
    });
    Object.keys(map).forEach(k => {
      Object.keys(aggs).forEach(a => {
        if (aggs[a].fn === 'mean') map[k][a] = map[k][a] / map[k]._count;
      });
    });
    return map;
  }

  function getFilteredRows(prefix) {
    if (!dashData[prefix]) return [];
    const all = dashData[prefix].rows;
    const fPlatform = document.getElementById(prefix + '-filter-platform')?.value || 'All';
    const fAge = document.getElementById(prefix + '-filter-age')?.value || 'All';
    const fGender = document.getElementById(prefix + '-filter-gender')?.value || 'All';
    const fLocation = document.getElementById(prefix + '-filter-location')?.value || 'All';
    const fObjective = document.getElementById(prefix + '-filter-objective')?.value || 'All';
    const fInterest = document.getElementById(prefix + '-filter-interest')?.value || 'All';
    const h = dashData[prefix].headers;
    const colPlatform = findCol(h, ['Platform_Name','Platform','platform_name']);
    const colAge = findCol(h, ['Age_Group','AgeGroup','age_group']);
    const colGender = findCol(h, ['Gender','gender']);
    const colLocation = findCol(h, ['Location','location']);
    const colObjective = findCol(h, ['Objective','objective']);
    const colInterest = findCol(h, ['interest','Interest','interest_category']);
    return all.filter(r =>
      (fPlatform === 'All' || !colPlatform || r[colPlatform] === fPlatform) &&
      (fAge === 'All' || !colAge || r[colAge] === fAge) &&
      (fGender === 'All' || !colGender || r[colGender] === fGender) &&
      (fLocation === 'All' || !colLocation || r[colLocation] === fLocation) &&
      (fObjective === 'All' || !colObjective || r[colObjective] === fObjective) &&
      (fInterest === 'All' || !colInterest || r[colInterest] === fInterest)
    );
  }

  function applyFilters(prefix) {
    const filtered = getFilteredRows(prefix);
    renderDashboardCharts(prefix, filtered, dashData[prefix].headers);
  }

  function resetFilters(prefix) {
    ['platform','age','gender','location','objective','interest'].forEach(f => {
      const el = document.getElementById(prefix + '-filter-' + f);
      if (el) el.value = 'All';
    });
    applyFilters(prefix);
  }

  function populateFilters(prefix, rows, headers) {
    const filterCols = {
      platform:  findCol(headers, ['Platform_Name','Platform']),
      age:       findCol(headers, ['Age_Group','AgeGroup']),
      gender:    findCol(headers, ['Gender']),
      location:  findCol(headers, ['Location']),
      objective: findCol(headers, ['Objective']),
      interest:  findCol(headers, ['interest','Interest'])
    };
    Object.entries(filterCols).forEach(([key, col]) => {
      const sel = document.getElementById(prefix + '-filter-' + key);
      if (!sel || !col) return;
      const vals = [...new Set(rows.map(r => r[col]).filter(Boolean))].sort();
      sel.innerHTML = '<option value="All">All</option>' + vals.map(v => `<option value="${v}">${v}</option>`).join('');
    });
  }

  function renderNativeDashboard(prefix) {
    const dash = document.getElementById(prefix + '-native-dash');
    if (dash) dash.style.display = 'flex';
  }

  function renderDashboardFromData(prefix, csvText) {
    const parsed = parseCSV(csvText);
    dashData[prefix] = parsed;
    const { rows, headers } = parsed;
    populateFilters(prefix, rows, headers);
    renderDashboardCharts(prefix, rows, headers);
  }

  function renderDashboardCharts(prefix, rows, headers) {
    const cfg = { responsive: true, displayModeBar: false };
    const layoutBase = {
      paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)',
      font: { color: '#EEEEF0', family: 'DM Sans, sans-serif', size: 12 },
      margin: { t: 44, b: 40, l: 50, r: 40 },
      legend: { orientation: 'h', y: 1.12, x: 0.5, xanchor: 'center', font: { size: 11 } },
      xaxis: { gridcolor: 'rgba(255,255,255,0.05)', zerolinecolor: 'rgba(255,255,255,0.08)' },
      yaxis: { gridcolor: 'rgba(255,255,255,0.05)', zerolinecolor: 'rgba(255,255,255,0.08)' }
    };

    const C = { gold: '#4A90E2', mint: '#6EC9A9', rose: '#E8937A', red: '#E87A7A', blue: '#7AA8E8', purple: '#A78BFA', amber: '#FBBF24' };

    const h = headers;
    const colPlatform  = findCol(h, ['Platform_Name','Platform']);
    const colRevenue   = findCol(h, ['Revenue','revenue']);
    const colBudget    = findCol(h, ['Budget_Spent','BudgetSpent','budget_spent']);
    const colROI       = findCol(h, ['ROI','roi']);
    const colCPA       = findCol(h, ['CPA','cpa']);
    const colCPC       = findCol(h, ['CPC','cpc']);
    const colCTR       = findCol(h, ['CTR','ctr']);
    const colConv      = findCol(h, ['Conversions','conversions']);
    const colProfit    = findCol(h, ['Profit','profit']);
    const colStatus    = findCol(h, ['status','Status']);
    const colMonth     = findCol(h, ['Month','month']);
    const colStartDate = findCol(h, ['Start_Date','StartDate']);
    const colAge       = findCol(h, ['Age_Group','AgeGroup']);
    const colGender    = findCol(h, ['Gender','gender']);
    const colLocation  = findCol(h, ['Location','location']);
    const colObjective = findCol(h, ['Objective','objective']);
    const colInterest  = findCol(h, ['interest','Interest']);

    rows.forEach(r => {
      if (!colProfit && colRevenue && colBudget) {
        r['_Profit'] = (parseFloat(r[colRevenue])||0) - (parseFloat(r[colBudget])||0);
      }
    });
    const profitCol = colProfit || '_Profit';

    function sumCol(arr, col) { return arr.reduce((s, r) => s + (parseFloat(r[col])||0), 0); }
    function meanCol(arr, col) { return arr.length ? sumCol(arr, col) / arr.length : 0; }

    const metricsEl = document.getElementById(prefix + '-dash-metrics');
    if (metricsEl) {
      const totalRev  = colRevenue ? sumCol(rows, colRevenue) : 0;
      const totalProf = sumCol(rows, profitCol);
      const avgROI    = colROI ? meanCol(rows, colROI) : 0;
      const totalConv = colConv ? sumCol(rows, colConv) : 0;
      const avgCPA    = colCPA ? meanCol(rows, colCPA) : 0;
      const avgCTR    = colCTR ? meanCol(rows, colCTR) : 0;
      const successRate = colROI ? (rows.filter(r => (parseFloat(r[colROI])||0) > 1).length / rows.length * 100) : 0;

      metricsEl.innerHTML = `
        <div class="qs-card c-gold"><div class="qs-label">Total Revenue</div><div class="qs-val">${fmtNum(totalRev)}</div></div>
        <div class="qs-card c-mint"><div class="qs-label">Total Profit</div><div class="qs-val">${fmtNum(totalProf)}</div></div>
        <div class="qs-card c-blue"><div class="qs-label">Avg ROI</div><div class="qs-val">${avgROI.toFixed(2)}x</div></div>
        <div class="qs-card c-rose"><div class="qs-label">Total Conversions</div><div class="qs-val">${fmtRaw(totalConv)}</div></div>
        <div class="qs-card" style="background:var(--surface2);border:1px solid var(--border2)"><div class="qs-label" style="color:var(--text3)">Avg CPA</div><div class="qs-val" style="color:var(--purple,#A78BFA)">$${avgCPA.toFixed(2)}</div></div>
        ${colCTR ? `<div class="qs-card" style="background:var(--surface2);border:1px solid var(--border2)"><div class="qs-label" style="color:var(--text3)">Avg CTR</div><div class="qs-val" style="color:var(--amber,#FBBF24)">${avgCTR.toFixed(2)}%</div></div>` : ''}
        <div class="qs-card" style="background:var(--surface2);border:1px solid var(--border2)"><div class="qs-label" style="color:var(--text3)">Campaigns</div><div class="qs-val" style="color:var(--text)">${rows.length.toLocaleString()}</div></div>
        <div class="qs-card" style="background:var(--surface2);border:1px solid var(--border2)"><div class="qs-label" style="color:var(--text3)">Success Rate</div><div class="qs-val" style="color:${successRate>=60?'var(--mint)':'var(--rose)'}">${successRate.toFixed(1)}%</div></div>
      `;
    }

    if (colPlatform && colRevenue) {
      const pMap = groupBy(rows, colPlatform, {
        rev: { col: colRevenue, fn: 'sum' },
        bud: colBudget ? { col: colBudget, fn: 'sum' } : { col: colRevenue, fn: 'sum' },
        roi: colROI ? { col: colROI, fn: 'mean' } : { col: colRevenue, fn: 'mean' }
      });
      const plats = Object.keys(pMap).sort((a,b) => pMap[b].rev - pMap[a].rev);
      const el = document.getElementById(prefix + '-chart-platform');
      if (el) {
        const traces = [
          { x: plats, y: plats.map(p => pMap[p].rev), name: 'Revenue', type: 'bar', marker: { color: C.gold }, text: plats.map(p => fmtNum(pMap[p].rev)), textposition: 'outside', textfont: { size: 10 } },
          { x: plats, y: plats.map(p => pMap[p].bud), name: 'Budget Spent', type: 'bar', marker: { color: C.blue }, text: plats.map(p => fmtNum(pMap[p].bud)), textposition: 'outside', textfont: { size: 10 } },
          { x: plats, y: plats.map(p => pMap[p].roi), name: 'ROI', type: 'scatter', mode: 'lines+markers', yaxis: 'y2', line: { color: C.mint, width: 3 }, marker: { size: 9, symbol: 'diamond' } }
        ];
        Plotly.newPlot(el, traces, Object.assign({}, layoutBase, {
          title: { text: 'Platform Performance', font: { size: 13 } }, barmode: 'group',
          yaxis: { title: 'Amount ($)', tickprefix: '$', gridcolor: 'rgba(255,255,255,0.05)' },
          yaxis2: { title: 'ROI (x)', overlaying: 'y', side: 'right', showgrid: false, ticksuffix: 'x' }
        }), cfg);
      }
    }

    const el2 = document.getElementById(prefix + '-chart-cost');
    if (el2 && colPlatform && colCPA) {
      const pMap2 = groupBy(rows, colPlatform, {
        cpa: { col: colCPA, fn: 'mean' },
        cpc: colCPC ? { col: colCPC, fn: 'mean' } : { col: colCPA, fn: 'mean' },
        ctr: colCTR ? { col: colCTR, fn: 'mean' } : { col: colCPA, fn: 'mean' }
      });
      const plats2 = Object.keys(pMap2).sort((a,b) => pMap2[b].cpa - pMap2[a].cpa);
      const traces2 = [
        { x: plats2, y: plats2.map(p => pMap2[p].cpa), name: 'Avg CPA', type: 'bar', marker: { color: C.red }, text: plats2.map(p => '$'+pMap2[p].cpa.toFixed(2)), textposition: 'outside', textfont: { size: 10 } }
      ];
      if (colCPC) traces2.push({ x: plats2, y: plats2.map(p => pMap2[p].cpc), name: 'Avg CPC', type: 'bar', marker: { color: C.rose }, text: plats2.map(p => '$'+pMap2[p].cpc.toFixed(2)), textposition: 'outside', textfont: { size: 10 } });
      if (colCTR) traces2.push({ x: plats2, y: plats2.map(p => pMap2[p].ctr), name: 'CTR (%)', type: 'scatter', mode: 'lines+markers', yaxis: 'y2', line: { color: C.mint, width: 3 }, marker: { size: 9, symbol: 'square' } });
      Plotly.newPlot(el2, traces2, Object.assign({}, layoutBase, {
        title: { text: 'Cost Metrics by Platform', font: { size: 13 } }, barmode: 'group',
        yaxis: { title: 'Cost ($)', tickprefix: '$', gridcolor: 'rgba(255,255,255,0.05)' },
        yaxis2: colCTR ? { title: 'CTR (%)', overlaying: 'y', side: 'right', showgrid: false, ticksuffix: '%' } : {}
      }), cfg);
    }

    const el3 = document.getElementById(prefix + '-chart-trend');
    if (el3 && colRevenue) {
      let monthKey = colMonth;
      if (!monthKey && colStartDate) {
        rows.forEach(r => { r['_Month'] = (r[colStartDate] || '').substring(0, 7); });
        monthKey = '_Month';
      }
      if (monthKey) {
        const mMap = groupBy(rows, monthKey, {
          rev: { col: colRevenue, fn: 'sum' },
          prof: { col: profitCol, fn: 'sum' },
          bud: colBudget ? { col: colBudget, fn: 'sum' } : { col: colRevenue, fn: 'sum' }
        });
        const months = Object.keys(mMap).filter(m => m && m.length >= 4).sort();
        const tTraces = [
          { x: months, y: months.map(m => mMap[m].rev), name: 'Revenue', type: 'bar', marker: { color: C.gold } },
          { x: months, y: months.map(m => mMap[m].prof), name: 'Profit', type: 'bar', marker: { color: C.mint } },
          { x: months, y: months.map(m => mMap[m].bud), name: 'Budget Spent', type: 'scatter', mode: 'lines+markers', yaxis: 'y2', line: { color: C.rose, width: 3 }, marker: { size: 8 } }
        ];
        Plotly.newPlot(el3, tTraces, Object.assign({}, layoutBase, {
          title: { text: 'Monthly Revenue, Profit & Budget Trend', font: { size: 13 } }, barmode: 'group',
          margin: { t: 44, b: 60, l: 60, r: 50 },
          xaxis: { title: 'Month', tickangle: -30, gridcolor: 'rgba(255,255,255,0.05)' },
          yaxis: { title: 'Revenue / Profit ($)', tickprefix: '$', gridcolor: 'rgba(255,255,255,0.05)' },
          yaxis2: { title: 'Budget Spent ($)', overlaying: 'y', side: 'right', showgrid: false, tickprefix: '$' }
        }), cfg);
      }
    }

    const el4 = document.getElementById(prefix + '-chart-status');
    if (el4) {
      const statusCol = colStatus;
      if (statusCol) {
        const sCounts = {};
        rows.forEach(r => { const v = r[statusCol] || 'Unknown'; sCounts[v] = (sCounts[v]||0)+1; });
        const sLabels = Object.keys(sCounts), sVals = sLabels.map(l => sCounts[l]);
        Plotly.newPlot(el4, [{ labels: sLabels, values: sVals, type: 'pie', hole: 0.45, marker: { colors: [C.mint, C.gold, C.rose, C.red, C.blue, C.purple] }, textinfo: 'percent+label', textfont: { size: 11 }, hovertemplate: '<b>%{label}</b><br>Count: %{value}<br>%{percent}<extra></extra>' }],
          Object.assign({}, layoutBase, { title: { text: 'Campaign Status Distribution', font: { size: 13 } }, margin: { t: 44, b: 20, l: 20, r: 20 }, showlegend: true, legend: { orientation: 'v', y: 0.5, x: 1.02 } }), cfg);
      } else {
        el4.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:200px;color:var(--text3);font-size:13px">No status column found</div>';
      }
    }

    const el5 = document.getElementById(prefix + '-chart-age');
    if (el5 && colAge && colRevenue) {
      const aMap = groupBy(rows, colAge, {
        rev: { col: colRevenue, fn: 'sum' },
        bud: colBudget ? { col: colBudget, fn: 'sum' } : { col: colRevenue, fn: 'sum' }
      });
      const ages = Object.keys(aMap).sort();
      Plotly.newPlot(el5, [
        { x: ages, y: ages.map(a => aMap[a].rev), name: 'Revenue', type: 'bar', marker: { color: C.gold } },
        { x: ages, y: ages.map(a => aMap[a].bud), name: 'Budget Spent', type: 'bar', marker: { color: C.blue } }
      ], Object.assign({}, layoutBase, {
        title: { text: 'Revenue vs Budget by Age Group', font: { size: 13 } }, barmode: 'group',
        yaxis: { title: 'Amount ($)', tickprefix: '$', gridcolor: 'rgba(255,255,255,0.05)' }
      }), cfg);
    } else if (el5) {
      el5.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:200px;color:var(--text3);font-size:13px">No Age_Group column found</div>';
    }

    const el6 = document.getElementById(prefix + '-chart-gender');
    if (el6 && colGender && colRevenue) {
      const gMap = groupBy(rows, colGender, {
        rev: { col: colRevenue, fn: 'sum' },
        bud: colBudget ? { col: colBudget, fn: 'sum' } : { col: colRevenue, fn: 'sum' },
        roi: colROI ? { col: colROI, fn: 'mean' } : { col: colRevenue, fn: 'mean' }
      });
      const gends = Object.keys(gMap);
      Plotly.newPlot(el6, [
        { x: gends, y: gends.map(g => gMap[g].rev), name: 'Revenue', type: 'bar', marker: { color: C.gold } },
        { x: gends, y: gends.map(g => gMap[g].bud), name: 'Budget', type: 'bar', marker: { color: C.blue } },
        { x: gends, y: gends.map(g => gMap[g].roi), name: 'ROI', type: 'scatter', mode: 'markers', marker: { size: 14, color: C.mint, symbol: 'star' }, yaxis: 'y2' }
      ], Object.assign({}, layoutBase, {
        title: { text: 'Gender Performance', font: { size: 13 } }, barmode: 'group',
        yaxis: { title: 'Amount ($)', tickprefix: '$', gridcolor: 'rgba(255,255,255,0.05)' },
        yaxis2: { title: 'ROI (x)', overlaying: 'y', side: 'right', showgrid: false, ticksuffix: 'x' }
      }), cfg);
    } else if (el6) {
      el6.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:200px;color:var(--text3);font-size:13px">No Gender column found</div>';
    }

    const el7 = document.getElementById(prefix + '-chart-objective');
    if (el7 && colObjective && colROI) {
      const oMap = groupBy(rows, colObjective, {
        roi: { col: colROI, fn: 'mean' },
        rev: colRevenue ? { col: colRevenue, fn: 'sum' } : { col: colROI, fn: 'mean' }
      });
      const objs = Object.keys(oMap).sort((a,b) => oMap[b].roi - oMap[a].roi);
      const roiVals = objs.map(o => oMap[o].roi);
      const colors = roiVals.map(v => v > 1 ? C.mint : v > 0.5 ? C.amber : C.red);
      Plotly.newPlot(el7, [{
        x: objs, y: roiVals, type: 'bar', marker: { color: colors },
        text: roiVals.map(v => v.toFixed(2) + 'x'), textposition: 'outside', textfont: { size: 11 },
        customdata: objs.map(o => oMap[o].rev),
        hovertemplate: '<b>%{x}</b><br>ROI: %{y:.2f}x<br>Revenue: $%{customdata:,.0f}<extra></extra>'
      }], Object.assign({}, layoutBase, {
        title: { text: 'ROI by Campaign Objective', font: { size: 13 } }, showlegend: false,
        yaxis: { title: 'ROI (x)', gridcolor: 'rgba(255,255,255,0.05)', ticksuffix: 'x' },
        xaxis: { tickangle: objs.length > 4 ? -30 : 0 },
        shapes: [{ type: 'line', x0: -0.5, x1: objs.length - 0.5, y0: 1, y1: 1, line: { color: 'rgba(255,255,255,0.3)', width: 1.5, dash: 'dash' } }]
      }), cfg);
    } else if (el7) {
      el7.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:200px;color:var(--text3);font-size:13px">No Objective/ROI column found</div>';
    }

    const el8 = document.getElementById(prefix + '-chart-location');
    if (el8 && colLocation && colRevenue) {
      const lMap = groupBy(rows, colLocation, {
        rev: { col: colRevenue, fn: 'sum' },
        roi: colROI ? { col: colROI, fn: 'mean' } : { col: colRevenue, fn: 'mean' }
      });
      const locs = Object.keys(lMap).sort((a,b) => lMap[b].rev - lMap[a].rev);
      const revVals = locs.map(l => lMap[l].rev);
      Plotly.newPlot(el8, [{
        x: locs, y: revVals, type: 'bar',
        marker: { color: revVals, colorscale: [[0,'#1e3a5f'],[0.5,'#4A90E2'],[1,'#6EC9A9']], showscale: false },
        text: revVals.map(v => fmtNum(v)), textposition: 'outside', textfont: { size: 10 },
        customdata: locs.map(l => lMap[l].roi),
        hovertemplate: '<b>%{x}</b><br>Revenue: $%{y:,.0f}<br>ROI: %{customdata:.2f}x<extra></extra>'
      }], Object.assign({}, layoutBase, {
        title: { text: 'Revenue by Location', font: { size: 13 } }, showlegend: false,
        margin: { t: 44, b: 80, l: 60, r: 40 },
        xaxis: { tickangle: -40, gridcolor: 'rgba(255,255,255,0.05)' },
        yaxis: { title: 'Revenue ($)', tickprefix: '$', gridcolor: 'rgba(255,255,255,0.05)' }
      }), cfg);
    } else if (el8) {
      el8.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:120px;color:var(--text3);font-size:13px">No Location column found</div>';
    }

    const el9 = document.getElementById(prefix + '-chart-interest');
    if (el9 && colInterest && colRevenue) {
      const iMap = groupBy(rows, colInterest, {
        rev: { col: colRevenue, fn: 'sum' },
        bud: colBudget ? { col: colBudget, fn: 'sum' } : { col: colRevenue, fn: 'sum' }
      });
      const ints = Object.keys(iMap).sort((a,b) => iMap[b].rev - iMap[a].rev).slice(0, 10);
      Plotly.newPlot(el9, [
        { x: ints, y: ints.map(i => iMap[i].rev), name: 'Revenue', type: 'bar', marker: { color: C.gold } },
        { x: ints, y: ints.map(i => iMap[i].bud), name: 'Budget', type: 'bar', marker: { color: C.blue } }
      ], Object.assign({}, layoutBase, {
        title: { text: 'Top 10 Interests: Revenue vs Budget', font: { size: 13 } }, barmode: 'group',
        margin: { t: 44, b: 90, l: 60, r: 40 },
        xaxis: { tickangle: -35, gridcolor: 'rgba(255,255,255,0.05)' },
        yaxis: { title: 'Amount ($)', tickprefix: '$', gridcolor: 'rgba(255,255,255,0.05)' }
      }), cfg);
    } else if (el9) {
      el9.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:200px;color:var(--text3);font-size:13px">No Interest column found</div>';
    }

    const el10 = document.getElementById(prefix + '-chart-platform-location');
    if (el10 && colPlatform && colLocation) {
      const locPlat = {};
      rows.forEach(r => {
        const loc = r[colLocation] || 'Unknown';
        const plat = r[colPlatform] || 'Unknown';
        if (!locPlat[plat]) locPlat[plat] = {};
        locPlat[plat][loc] = (locPlat[plat][loc] || 0) + 1;
      });
      const allLocs = [...new Set(rows.map(r => r[colLocation]).filter(Boolean))].sort();
      const allPlats = Object.keys(locPlat);
      const platColors = [C.gold, C.mint, C.rose, C.blue, C.red, C.purple, C.amber];
      const stackTraces = allPlats.map((p, i) => ({
        x: allLocs, y: allLocs.map(l => locPlat[p][l] || 0), name: p, type: 'bar',
        marker: { color: platColors[i % platColors.length] }
      }));
      Plotly.newPlot(el10, stackTraces, Object.assign({}, layoutBase, {
        title: { text: 'Platform Distribution by Location', font: { size: 13 } }, barmode: 'stack',
        margin: { t: 44, b: 80, l: 50, r: 40 },
        xaxis: { tickangle: -35, gridcolor: 'rgba(255,255,255,0.05)' },
        yaxis: { title: 'Number of Campaigns', gridcolor: 'rgba(255,255,255,0.05)' }
      }), cfg);
    } else if (el10) {
      el10.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:200px;color:var(--text3);font-size:13px">No Platform/Location column found</div>';
    }
  }

  // ===== INIT =====
  window.addEventListener('DOMContentLoaded', () => {
    setLang('ar'); // التهيئة للغة العربية افتراضياً
  });

  // ===== PUBLIC API =====
  return {
    doAuth, createCompany, skipCompany, goTab, goToLanding,
    triggerUpload, handleFileUpload, resetTab,
    applyFilters, resetFilters, runPreCampaign, updateDuration,
    handleChatFileUpload, sendQuick, sendChat, setLang
  };

})();