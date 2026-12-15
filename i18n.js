// All visible text lives here. To add a word, add its key to all three languages.
const I18N = {
en: {
  f_stage:"Stage", stage:"Stage", qualifier:"Qualifier", final:"Final", single:"Single round",
  site:"CTF Malaysia", tagline:"Find Malaysian CTF competitions", nav_home:"Home", nav_report:"Report a problem", nav_about:"About", menu:"Menu",
  report:"Report a problem", search_ph:"Search by name, organiser, area or tag",
  f_format:"Format", f_phase:"Phase", f_area:"Area", f_status:"Status", any:"Any",
  online:"Online", onsite:"On-site", hybrid:"Hybrid", national:"National", regional:"Regional",
  upcoming:"Upcoming", ongoing:"Ongoing", past:"Past", view_list:"List", view_cal:"Calendar",
  results:"{n} events", empty:"No events match these filters. Try setting a filter back to Any.", more:"+{n} more",
  start:"Starts", end:"Ends", organiser:"Organiser", format:"Format", phase:"Phase", area:"Area", prize:"Prize",
  official:"Official website", visit:"Open official page", verified:"Last verified", back:"Back to all events",
  not_found:"We couldn’t find this event.", sample_warn:"This is sample data. Check the official page before you rely on it.", tbd:"Not announced",
  report_title:"Report a problem", report_intro:"Found wrong or misleading information? Tell us what to fix.",
  r_event:"Event", r_general:"Whole site (not one event)", r_type:"What’s wrong?", r_wrong_date:"Wrong date or time", r_wrong_link:"Broken or wrong link",
  r_misleading:"Misleading information", r_missing:"Missing event", r_other:"Something else", r_details:"Details",
  r_details_ph:"What is wrong, and what should it say? Add a source link if you have one.",
  r_github:"Report on GitHub", r_email:"Send by email", r_need:"Add some details first.", r_note:"GitHub needs a free account. Email works without one.",
  about_title:"About", about_1:"CTF Malaysia lists capture-the-flag competitions held in or open to Malaysia.",
  about_2:"Information comes from organisers’ pages and can change. Always confirm on the official page.",
  about_3:"Spotted a mistake or a missing event? Use Report a problem.", footer:"Times are Malaysia time (UTC+8).",
  prev:"Previous month", next:"Next month", loading:"Loading…", load_fail:"Couldn’t load events. Refresh the page and try again."
},
zh: {
  f_stage:"赛程阶段", stage:"赛程阶段", qualifier:"资格赛", final:"决赛", single:"单轮赛",
  site:"马来西亚 CTF", tagline:"查找马来西亚 CTF 赛事", nav_home:"首页", nav_report:"报告问题", nav_about:"关于", menu:"菜单",
  report:"报告问题", search_ph:"按名称、主办方、地区或标签搜索",
  f_format:"形式", f_phase:"级别", f_area:"地区", f_status:"状态", any:"不限",
  online:"线上", onsite:"线下", hybrid:"线上线下结合", national:"全国", regional:"区域",
  upcoming:"即将开始", ongoing:"进行中", past:"已结束", view_list:"列表", view_cal:"日历",
  results:"共 {n} 场赛事", empty:"没有符合条件的赛事。请把筛选条件改回“不限”试试。", more:"还有 {n} 场",
  start:"开始", end:"结束", organiser:"主办方", format:"形式", phase:"级别", area:"地区", prize:"奖金/奖品",
  official:"官方网站", visit:"打开官方页面", verified:"最后核实", back:"返回全部赛事",
  not_found:"找不到这场赛事。", sample_warn:"这是示例数据。请先到官方页面核实。", tbd:"尚未公布",
  report_title:"报告问题", report_intro:"发现错误或误导性信息？请告诉我们需要修改什么。",
  r_event:"赛事", r_general:"整个网站（不针对某一赛事）", r_type:"问题类型", r_wrong_date:"日期或时间有误", r_wrong_link:"链接失效或错误",
  r_misleading:"信息具有误导性", r_missing:"缺少赛事", r_other:"其他", r_details:"详细说明",
  r_details_ph:"哪里有误？应该是什么？如有来源链接请一并附上。",
  r_github:"在 GitHub 上报告", r_email:"通过电子邮件发送", r_need:"请先填写详细说明。", r_note:"使用 GitHub 需要免费账号，电子邮件则不需要。",
  about_title:"关于", about_1:"马来西亚 CTF 收录在马来西亚举办或向马来西亚参赛者开放的夺旗赛（CTF）。",
  about_2:"信息来自主办方页面，可能会有变动。请务必以官方页面为准。",
  about_3:"发现错误或遗漏的赛事？请使用“报告问题”。", footer:"时间为马来西亚时间（UTC+8）。",
  prev:"上个月", next:"下个月", loading:"加载中…", load_fail:"无法加载赛事。请刷新页面后重试。"
},
ms: {
  f_stage:"Pusingan", stage:"Pusingan", qualifier:"Saringan", final:"Akhir", single:"Satu pusingan",
  site:"CTF Malaysia", tagline:"Cari pertandingan CTF di Malaysia", nav_home:"Laman Utama", nav_report:"Laporkan masalah", nav_about:"Tentang", menu:"Menu",
  report:"Laporkan masalah", search_ph:"Cari ikut nama, penganjur, kawasan atau tag",
  f_format:"Format", f_phase:"Peringkat", f_area:"Kawasan", f_status:"Status", any:"Semua",
  online:"Dalam talian", onsite:"Di lokasi", hybrid:"Hibrid", national:"Kebangsaan", regional:"Wilayah",
  upcoming:"Akan datang", ongoing:"Sedang berlangsung", past:"Telah tamat", view_list:"Senarai", view_cal:"Kalendar",
  results:"{n} acara", empty:"Tiada acara sepadan dengan tapisan ini. Cuba tetapkan semula tapisan kepada Semua.", more:"+{n} lagi",
  start:"Mula", end:"Tamat", organiser:"Penganjur", format:"Format", phase:"Peringkat", area:"Kawasan", prize:"Hadiah",
  official:"Laman web rasmi", visit:"Buka halaman rasmi", verified:"Disahkan pada", back:"Kembali ke semua acara",
  not_found:"Acara ini tidak ditemui.", sample_warn:"Ini data contoh. Semak halaman rasmi sebelum bergantung padanya.", tbd:"Belum diumumkan",
  report_title:"Laporkan masalah", report_intro:"Jumpa maklumat yang salah atau mengelirukan? Beritahu kami apa yang perlu dibetulkan.",
  r_event:"Acara", r_general:"Seluruh laman (bukan satu acara)", r_type:"Apa yang salah?", r_wrong_date:"Tarikh atau masa salah", r_wrong_link:"Pautan rosak atau salah",
  r_misleading:"Maklumat mengelirukan", r_missing:"Acara tiada dalam senarai", r_other:"Lain-lain", r_details:"Butiran",
  r_details_ph:"Apa yang salah dan apa yang sepatutnya? Sertakan pautan sumber jika ada.",
  r_github:"Laporkan di GitHub", r_email:"Hantar melalui e-mel", r_need:"Sila isi butiran dahulu.", r_note:"GitHub memerlukan akaun percuma. E-mel tidak memerlukannya.",
  about_title:"Tentang", about_1:"CTF Malaysia menyenaraikan pertandingan capture-the-flag yang diadakan di Malaysia atau terbuka kepada peserta Malaysia.",
  about_2:"Maklumat diambil daripada halaman penganjur dan boleh berubah. Sentiasa sahkan di halaman rasmi.",
  about_3:"Nampak kesilapan atau acara yang tiada? Gunakan Laporkan masalah.", footer:"Masa ialah waktu Malaysia (UTC+8).",
  prev:"Bulan sebelumnya", next:"Bulan seterusnya", loading:"Memuatkan…", load_fail:"Tidak dapat memuatkan acara. Muat semula halaman dan cuba lagi."
}
};
const STATE_ZH = {"Johor":"柔佛","Kedah":"吉打","Kelantan":"吉兰丹","Melaka":"马六甲","Negeri Sembilan":"森美兰","Pahang":"彭亨","Perak":"霹雳","Perlis":"玻璃市","Pulau Pinang":"槟城","Sabah":"沙巴","Sarawak":"砂拉越","Selangor":"雪兰莪","Terengganu":"登嘉楼","Kuala Lumpur":"吉隆坡","Labuan":"纳闽","Putrajaya":"布城"};
const STATES = Object.keys(STATE_ZH);

// Traditional Chinese (繁體中文)
I18N.zht = {
  site:"馬來西亞 CTF", tagline:"查找馬來西亞 CTF 賽事", nav_home:"首頁", nav_report:"回報問題", nav_about:"關於", menu:"選單",
  report:"回報問題", search_ph:"按名稱、主辦方、地區或標籤搜尋",
  f_format:"形式", f_phase:"級別", f_stage:"賽程階段", f_area:"地區", f_status:"狀態", any:"不限",
  online:"線上", onsite:"線下", hybrid:"線上線下結合", national:"全國", regional:"區域",
  qualifier:"資格賽", final:"決賽", single:"單輪賽",
  upcoming:"即將開始", ongoing:"進行中", past:"已結束", view_list:"列表", view_cal:"日曆",
  results:"共 {n} 場賽事", empty:"沒有符合條件的賽事。請把篩選條件改回「不限」試試。", more:"還有 {n} 場",
  start:"開始", end:"結束", organiser:"主辦方", format:"形式", phase:"級別", stage:"賽程階段", area:"地區", prize:"獎金／獎品",
  official:"官方網站", visit:"開啟官方頁面", verified:"最後核實", back:"返回全部賽事",
  not_found:"找不到這場賽事。", sample_warn:"這是範例資料。請先到官方頁面核實。", tbd:"尚未公布",
  report_title:"回報問題", report_intro:"發現錯誤或誤導性資訊？請告訴我們需要修改什麼。",
  r_event:"賽事", r_general:"整個網站（不針對某一賽事）", r_type:"問題類型", r_wrong_date:"日期或時間有誤", r_wrong_link:"連結失效或錯誤",
  r_misleading:"資訊具有誤導性", r_missing:"缺少賽事", r_other:"其他", r_details:"詳細說明",
  r_details_ph:"哪裡有誤？應該是什麼？如有來源連結請一併附上。",
  r_github:"在 GitHub 上回報", r_email:"透過電子郵件傳送", r_need:"請先填寫詳細說明。", r_note:"使用 GitHub 需要免費帳號，電子郵件則不需要。",
  about_title:"關於", about_1:"馬來西亞 CTF 收錄在馬來西亞舉辦或向馬來西亞參賽者開放的奪旗賽（CTF）。",
  about_2:"資訊來自主辦方頁面，可能會有變動。請務必以官方頁面為準。",
  about_3:"發現錯誤或遺漏的賽事？請使用「回報問題」。", footer:"時間為馬來西亞時間（UTC+8）。",
  prev:"上個月", next:"下個月", loading:"載入中…", load_fail:"無法載入賽事。請重新整理頁面後再試。"
};
const STATE_ZHT = {"Johor":"柔佛","Kedah":"吉打","Kelantan":"吉蘭丹","Melaka":"馬六甲","Negeri Sembilan":"森美蘭","Pahang":"彭亨","Perak":"霹靂","Perlis":"玻璃市","Pulau Pinang":"檳城","Sabah":"沙巴","Sarawak":"砂拉越","Selangor":"雪蘭莪","Terengganu":"登嘉樓","Kuala Lumpur":"吉隆坡","Labuan":"納閩","Putrajaya":"布城"};
