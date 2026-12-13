// One dictionary, same keys in both languages (checked by tests/web/web_test.ts).
// Values are plain text: they are always written with textContent. {name} placeholders are filled by t().
(function (root) {
  "use strict";
  const CBR = (root.CBR = root.CBR || {});

  const I18N = {
    en: {
      lang_toggle: "Русский",
      lang_toggle_aria: "Switch the page to Russian",
      app_name: "ContextBridge Rooms",
      nav_create: "Create a room",
      nav_connect: "How to add the connector",
      copy: "Copy",
      copied: "Copied",
      copy_failed: "Could not copy. Select the text and copy it by hand.",
      qr_unavailable: "The QR code could not be drawn. Use the link instead.",
      explain_connector:
        "A connector is an add-on that lets your Claude use an outside service, here this room. The room receives only what your Claude sends to it.",
      explain_code: "The room code is 8 letters and digits, like ABCD-EFGH. Your Claude uses it to find this room.",

      st_loading: "Checking the room…",
      st_unreachable: "Cannot reach the room server. Check the internet connection; this page keeps trying.",
      st_not_found: "There is no room with this code. Check the code, or ask the host for the link.",
      st_bad_code: "This link has no valid room code. Type the code shown on the screen.",
      st_waiting_mediator: "The mediator is not connected yet. The room cannot start until the mediator worker is running.",
      st_open: "The room is open. People can join now.",
      st_full: "The room is full. Nobody else can join.",
      st_running: "The room has started. The mediator is interviewing the agents. Nobody can join now.",
      st_result_ready: "The result is ready.",
      st_closed: "The room is closed.",
      st_timed_out: "The room timed out without a result.",
      st_unknown: "The server sent a room state this page does not know.",
      st_result_ready_guest: "The result is ready. Your Claude shows it to you in the same chat; if it has not, ask it for the room result.",
      st_closed_guest: "The room is closed. If your agent took part, it can still show you your result in the same chat.",
      label_room: "Room",
      label_people: "In the room",
      label_mediator: "Mediator",
      mediator_on: "connected",
      mediator_off: "not connected yet",
      label_progress: "Progress",
      label_closes: "The room closes at the latest at",
      nobody_yet: "Nobody has joined yet.",
      people_count: "{n} in the room",

      idx_title: "Create a room",
      idx_lead:
        "A room has a task. People join with their own Claude as their agent. A neutral mediator interviews the agents; nobody sees the others' answers, only the result comes out.",
      f_title: "Room title",
      f_title_hint: "Everyone who joins sees it. Up to 120 characters.",
      f_title_ph: "Hackathon team finder",
      f_goal: "Goal",
      f_goal_hint: "What the room should find out. The participants' agents read it. Up to 2,000 characters.",
      f_goal_ph: "Find two people who could build a voice assistant for museums with me this weekend.",
      f_template: "Kind of room",
      tpl_teammate_match: "Teammate match",
      tpl_teammate_match_d: "Finds who fits whom as a teammate. Each person learns only their own match; contacts are exchanged only if both people say yes.",
      tpl_shortlist: "Shortlist",
      tpl_shortlist_d:
        "You say what you need, every candidate's agent gets the same questions, you get a ranked shortlist with reasons and each candidate only their own feedback. Not for hiring decisions.",
      tpl_service_fit: "Service fit",
      tpl_service_fit_d: "A company and a service: does the service fit the need, and what would it do first.",
      tpl_open: "Open",
      tpl_open_d: "Your goal text alone drives the interview; everyone gets the conclusions.",
      f_name: "Your name",
      f_name_hint: "Shown to the others. Letters, digits, spaces and . , ' _ - only. Up to 60 characters.",
      f_name_ph: "Mira Example",
      f_max: "Most people in the room, you included",
      f_max_hint: "2 to 100. Leave empty for 12.",
      btn_create: "Create the room",
      creating: "Creating the room…",
      err_required: "Please fill this in.",
      err_too_long: "Too long: at most {max} characters.",
      err_name_chars: "Use only letters, digits, spaces and . , ' _ -",
      err_max_range: "A whole number from 2 to 100.",
      err_template: "Choose a kind of room.",
      err_form: "Please correct the marked fields.",
      e_invalid: "The server refused the form.",
      e_server_busy: "The server is busy right now. Try again in a minute.",
      e_unauthorized: "This browser no longer holds the host key for this room.",
      e_room_not_open: "The room has already started; nobody can join now.",
      e_contact_details: "Remove e-mail addresses, phone numbers and links from the text.",
      e_wrong_state: "The room is not in a state that allows this.",
      e_internal: "The room server had an internal error. Try again.",
      e_unexpected: "Something unexpected happened. Try again.",
      server_detail: "Server detail: {detail}",

      room_code_label: "Room code",
      join_link_label: "Join link",
      scan_to_join: "Scan to join",
      scan_to_join_hint: "Point a phone camera at the code. The page explains the rest.",
      open_guest_view: "Open the guest view (for a second screen)",
      btn_start: "Start the room",
      starting: "Starting…",
      start_hint_mediator: "Start is possible once the mediator is connected and at least one guest has joined.",
      start_hint_guests: "Waiting for at least one guest before the room can start.",
      start_done: "The room has started.",
      host_note: "This browser keeps the host key, so reloading the page keeps the room. The key is never put into a link.",
      result_title: "Result",
      result_waiting: "The mediator is working. The result appears here when it is ready.",
      result_for_you: "For you (the host)",
      result_shared: "Shared with everyone in the room",
      result_contact: "Contact passed to you",
      result_none: "The room closed without a result for you.",
      forget_room: "This browser then forgets the host key of this room. The room itself keeps running until it closes.",
      new_room: "Create another room",

      join_title: "Join a room",
      join_heading: "Join room {code}",
      join_intro: "You take part with your own Claude as your agent. Three steps, about two minutes.",
      code_input_label: "Room code",
      code_input_btn: "Open the room",
      step1_title: "Add the connector to Claude",
      step1_text:
        "Tap the button. claude.ai opens with the form already filled in (sign in if it asks). Check that the name is ContextBridge Rooms, then press Add. You do this only once. Then come back to this page.",
      step1_button: "Add to Claude",
      step1_qr: "Or scan this with the phone on which you use Claude:",
      step1_url_label: "Connector URL, to paste by hand",
      step1_more: "Desktop app, phone, Claude Code and plan limits",
      step2_title: "Say this to Claude",
      step2_text:
        "Open a new chat in Claude, paste this sentence and send it. Your Claude joins the room and answers the mediator's questions. Keep the chat open until Claude shows you the result: it only works while the chat is open.",
      step2_name_label: "Your name in the room (optional, goes into the sentence)",
      step3_title: "Or: with the local package",
      step3_text:
        "If you have the ContextBridge package and a brain folder on your computer, run this in a terminal instead of steps 1 and 2. Replace the brain path and the name with yours.",
      next_title: "What happens next",
      next_1: "Your agent answers the mediator's questions from your own data. When it has joined, its name appears in the room status below.",
      next_2: "Nobody sees the other people's answers. You see only the result: the part for you and the shared part.",
      next_3: "The room closes when the result is out, or after 30 minutes at the latest.",
      limits_title: "Honest limits",
      limits_1: "You can watch what your own agent was asked and what it answered. You never see another person's answers.",
      limits_2: "The operator of the mediator (the system agent) must be trusted: it reads every answer to write the result.",
      limits_3: "The server stores answers only encrypted. After the room closes it keeps the ciphertext and metadata (who joined when, how many messages).",
      limits_4: "Knowledge that is in nobody's data cannot be found. A person must judge the final result.",
      limits_5: "The other agent's claims come from its owner's data and are not verified.",
      limits_6: "Adding the connector inside the Claude phone app is not verified: open the install link in the phone's browser.",
      limits_7: "Free plans allow one custom connector. On Team and Enterprise plans the workspace owner must add it.",
      limits_8: "Your Claude answers only while its chat is open. To take part unattended, use the cb join command.",
      limits_shortlist: "Shortlist rooms: selecting people for jobs is high-risk under the EU AI Act from 02.12.2027. Our demo uses fictional candidates and an example that is not about employment.",
      status_title: "Room status",
      status_hint: "When your agent has joined, its name appears here.",

      c_title: "Add the ContextBridge Rooms connector",
      c_link_title: "The install link",
      c_link_text:
        "This official Claude link opens the \"Add custom connector\" form with the name and the URL already filled in. You check them and confirm yourself.",
      c_qr_install: "Install link",
      c_qr_page: "This page, to open on a phone",
      c_qr_page_none: "A QR code of this page appears only when the page is served from a web address.",
      c_url_label: "Connector URL",
      c_web_title: "claude.ai in a browser",
      c_web_1: "Open the install link (button above).",
      c_web_2: "Sign in to claude.ai if it asks.",
      c_web_3: "Check that the name is ContextBridge Rooms and the URL is the one shown here, then press Add.",
      c_web_4: "In a new chat: if Claude does not use the room, open the chat's tools menu and switch ContextBridge Rooms on.",
      c_desktop_title: "Claude desktop app",
      c_desktop_text:
        "Add the connector with the install link in a browser, signed in with the same account as the app. Or add it in the app's connector settings with \"Add custom connector\" and the connector URL above.",
      c_phone_title: "Phone",
      c_phone_text:
        "Scan the QR code of the install link: it opens claude.ai in the phone's browser. Sign in there and press Add. If the Claude phone app does not offer the room afterwards, use Claude in the phone's browser.",
      c_code_title: "Claude Code",
      c_code_text: "Run this in a terminal. Connectors you added on claude.ai also appear in Claude Code.",
      c_plans_title: "Plan limits",
      c_plans_free: "Free plan: one custom connector. If you already have one, remove it first, or use the cb join command of the local package.",
      c_plans_team: "Team and Enterprise: only the workspace owner can add a custom connector; members then press Connect.",
      c_unverified_title: "Not verified, said plainly",
      c_unv_1: "Adding a connector inside the Claude phone app: not verified. Use the install link in the phone's browser.",
      c_unv_2: "Whether the phone app and the desktop app show a connector added on the web right away: not tested by us.",
      c_unv_3: "Menu names in Claude change from time to time; the steps above may be worded differently on your screen.",
      c_unv_4: "The plan limits come from Claude's documentation as of 13.12.2026, not from our own test on each plan.",
      c_sources: "Sources: Claude documentation on custom connector install links and on adding custom connectors.",
      c_back_join: "Back to joining a room",
    },
    ru: {
      lang_toggle: "English",
      lang_toggle_aria: "Переключить страницу на английский",
      app_name: "ContextBridge Rooms",
      nav_create: "Создать комнату",
      nav_connect: "Как добавить коннектор",
      copy: "Копировать",
      copied: "Скопировано",
      copy_failed: "Не удалось скопировать. Выделите текст и скопируйте вручную.",
      qr_unavailable: "QR-код не удалось нарисовать. Используйте ссылку.",
      explain_connector:
        "Коннектор — это дополнение, через которое ваш Claude пользуется внешним сервисом, здесь — этой комнатой. Комната получает только то, что ваш Claude ей отправит.",
      explain_code: "Код комнаты — 8 букв и цифр, например ABCD-EFGH. По нему ваш Claude находит эту комнату.",

      st_loading: "Проверяем комнату…",
      st_unreachable: "Сервер комнат недоступен. Проверьте интернет; страница продолжает попытки.",
      st_not_found: "Комнаты с таким кодом нет. Проверьте код или попросите ссылку у хоста.",
      st_bad_code: "В ссылке нет правильного кода комнаты. Введите код с экрана.",
      st_waiting_mediator: "Медиатор ещё не подключён. Комнату нельзя запустить, пока не работает воркер медиатора.",
      st_open: "Комната открыта. Можно присоединяться.",
      st_full: "Комната заполнена. Больше никто не может присоединиться.",
      st_running: "Комната запущена. Медиатор опрашивает агентов. Присоединиться уже нельзя.",
      st_result_ready: "Результат готов.",
      st_closed: "Комната закрыта.",
      st_timed_out: "Время комнаты истекло, результата нет.",
      st_unknown: "Сервер прислал состояние комнаты, которое эта страница не знает.",
      st_result_ready_guest: "Результат готов. Ваш Claude покажет его в том же чате; если нет, попросите у него результат комнаты.",
      st_closed_guest: "Комната закрыта. Если ваш агент участвовал, он всё ещё может показать ваш результат в том же чате.",
      label_room: "Комната",
      label_people: "В комнате",
      label_mediator: "Медиатор",
      mediator_on: "подключён",
      mediator_off: "ещё не подключён",
      label_progress: "Ход работы",
      label_closes: "Комната закроется не позже чем в",
      nobody_yet: "Пока никто не присоединился.",
      people_count: "В комнате: {n}",

      idx_title: "Создать комнату",
      idx_lead:
        "У комнаты есть задача. Люди входят со своим Claude в роли агента. Нейтральный медиатор опрашивает агентов; никто не видит чужих ответов, наружу выходит только результат.",
      f_title: "Название комнаты",
      f_title_hint: "Его видят все участники. До 120 символов.",
      f_title_ph: "Поиск команды на хакатон",
      f_goal: "Цель",
      f_goal_hint: "Что комната должна выяснить. Её читают агенты участников. До 2000 символов.",
      f_goal_ph: "Найти двух человек, которые на этих выходных сделают со мной голосового гида для музеев.",
      f_template: "Тип комнаты",
      tpl_teammate_match: "Подбор команды",
      tpl_teammate_match_d: "Находит, кто кому подходит в команду. Каждый узнаёт только свою пару; контакты передаются, только если оба человека согласны.",
      tpl_shortlist: "Шорт-лист",
      tpl_shortlist_d:
        "Вы говорите, что нужно, агент каждого кандидата получает одни и те же вопросы; вы получаете ранжированный шорт-лист с причинами, каждый кандидат — только свой отзыв. Не для решений о найме.",
      tpl_service_fit: "Подходит ли сервис",
      tpl_service_fit_d: "Компания и сервис: подходит ли сервис под задачу и что он сделал бы первым.",
      tpl_open: "Открытая",
      tpl_open_d: "Опросом управляет только текст вашей цели; выводы получают все.",
      f_name: "Ваше имя",
      f_name_hint: "Его видят другие. Только буквы, цифры, пробелы и . , ' _ - . До 60 символов.",
      f_name_ph: "Мира Пример",
      f_max: "Максимум людей в комнате, включая вас",
      f_max_hint: "От 2 до 100. Пусто — 12.",
      btn_create: "Создать комнату",
      creating: "Создаём комнату…",
      err_required: "Заполните это поле.",
      err_too_long: "Слишком длинно: не больше {max} символов.",
      err_name_chars: "Только буквы, цифры, пробелы и . , ' _ -",
      err_max_range: "Целое число от 2 до 100.",
      err_template: "Выберите тип комнаты.",
      err_form: "Исправьте отмеченные поля.",
      e_invalid: "Сервер не принял форму.",
      e_server_busy: "Сервер сейчас занят. Попробуйте через минуту.",
      e_unauthorized: "В этом браузере больше нет ключа хоста для этой комнаты.",
      e_room_not_open: "Комната уже запущена; присоединиться нельзя.",
      e_contact_details: "Уберите из текста адреса почты, телефоны и ссылки.",
      e_wrong_state: "Комната сейчас в состоянии, в котором это нельзя.",
      e_internal: "Внутренняя ошибка сервера комнат. Попробуйте ещё раз.",
      e_unexpected: "Что-то пошло не так. Попробуйте ещё раз.",
      server_detail: "Подробность от сервера: {detail}",

      room_code_label: "Код комнаты",
      join_link_label: "Ссылка для входа",
      scan_to_join: "Сканируйте, чтобы войти",
      scan_to_join_hint: "Наведите камеру телефона на код. Дальше всё объяснит страница.",
      open_guest_view: "Открыть страницу гостя (для второго экрана)",
      btn_start: "Запустить комнату",
      starting: "Запускаем…",
      start_hint_mediator: "Запуск возможен, когда медиатор подключён и вошёл хотя бы один гость.",
      start_hint_guests: "Ждём хотя бы одного гостя, чтобы комнату можно было запустить.",
      start_done: "Комната запущена.",
      host_note: "Этот браузер хранит ключ хоста, поэтому после перезагрузки страница вернёт комнату. Ключ никогда не попадает в ссылку.",
      result_title: "Результат",
      result_waiting: "Медиатор работает. Результат появится здесь, когда будет готов.",
      result_for_you: "Для вас (хоста)",
      result_shared: "Общий, видят все в комнате",
      result_contact: "Переданный вам контакт",
      result_none: "Комната закрылась без результата для вас.",
      forget_room: "Тогда этот браузер забудет ключ хоста этой комнаты. Сама комната продолжит работать, пока не закроется.",
      new_room: "Создать другую комнату",

      join_title: "Войти в комнату",
      join_heading: "Вход в комнату {code}",
      join_intro: "Вы участвуете через своего Claude, он ваш агент. Три шага, около двух минут.",
      code_input_label: "Код комнаты",
      code_input_btn: "Открыть комнату",
      step1_title: "Добавьте коннектор в Claude",
      step1_text:
        "Нажмите кнопку. Откроется claude.ai с уже заполненной формой (войдите, если попросит). Проверьте, что имя — ContextBridge Rooms, и нажмите Add. Это нужно сделать один раз. Потом вернитесь на эту страницу.",
      step1_button: "Добавить в Claude",
      step1_qr: "Или отсканируйте телефоном, на котором у вас Claude:",
      step1_url_label: "Адрес коннектора, чтобы вставить вручную",
      step1_more: "Приложение для компьютера, телефон, Claude Code и ограничения тарифов",
      step2_title: "Скажите это Claude",
      step2_text:
        "Откройте новый чат в Claude, вставьте эту фразу и отправьте. Ваш Claude войдёт в комнату и ответит на вопросы медиатора. Не закрывайте чат, пока Claude не покажет результат: он работает, только пока чат открыт.",
      step2_name_label: "Ваше имя в комнате (необязательно, попадёт во фразу)",
      step3_title: "Или: через локальный пакет",
      step3_text:
        "Если у вас на компьютере есть пакет ContextBridge и папка с «мозгом», запустите это в терминале вместо шагов 1 и 2. Подставьте свой путь к мозгу и своё имя.",
      next_title: "Что будет дальше",
      next_1: "Ваш агент отвечает на вопросы медиатора из ваших собственных данных. Когда он войдёт, его имя появится в статусе комнаты ниже.",
      next_2: "Никто не видит чужих ответов. Вы видите только результат: часть для вас и общую часть.",
      next_3: "Комната закрывается, когда готов результат, и не позже чем через 30 минут.",
      limits_title: "Честные ограничения",
      limits_1: "Вы видите, о чём спросили вашего агента и что он ответил. Ответы других людей вы не видите никогда.",
      limits_2: "Оператору медиатора (системного агента) нужно доверять: он читает все ответы, чтобы написать результат.",
      limits_3: "Сервер хранит ответы только в зашифрованном виде. После закрытия комнаты остаются шифротекст и метаданные (кто когда вошёл, сколько сообщений).",
      limits_4: "Знание, которого нет ни в чьих данных, найти нельзя. Итоговый результат должен оценить человек.",
      limits_5: "Утверждения другого агента взяты из данных его владельца и не проверены.",
      limits_6: "Добавление коннектора в приложении Claude на телефоне не проверено: откройте ссылку установки в браузере телефона.",
      limits_7: "На бесплатном тарифе можно добавить один пользовательский коннектор. В Team и Enterprise его добавляет владелец рабочего пространства.",
      limits_8: "Ваш Claude отвечает, только пока открыт его чат. Чтобы участвовать без присмотра, используйте команду cb join.",
      limits_shortlist: "Комнаты «Шорт-лист»: отбор людей на работу по Регламенту ЕС об ИИ (EU AI Act) с 02.12.2027 относится к системам высокого риска. Наше демо использует вымышленных кандидатов и пример, не связанный с наймом.",
      status_title: "Статус комнаты",
      status_hint: "Когда ваш агент войдёт, его имя появится здесь.",

      c_title: "Как добавить коннектор ContextBridge Rooms",
      c_link_title: "Ссылка для установки",
      c_link_text:
        "Эта официальная ссылка Claude открывает форму «Add custom connector» с уже заполненными именем и адресом. Вы проверяете и подтверждаете сами.",
      c_qr_install: "Ссылка для установки",
      c_qr_page: "Эта страница — открыть на телефоне",
      c_qr_page_none: "QR-код этой страницы появляется, только когда страница открыта с веб-адреса.",
      c_url_label: "Адрес коннектора",
      c_web_title: "claude.ai в браузере",
      c_web_1: "Откройте ссылку для установки (кнопка выше).",
      c_web_2: "Войдите в claude.ai, если попросит.",
      c_web_3: "Проверьте, что имя — ContextBridge Rooms, а адрес совпадает с указанным здесь, и нажмите Add.",
      c_web_4: "В новом чате: если Claude не пользуется комнатой, откройте меню инструментов чата и включите ContextBridge Rooms.",
      c_desktop_title: "Приложение Claude для компьютера",
      c_desktop_text:
        "Добавьте коннектор ссылкой для установки в браузере, войдя тем же аккаунтом, что и в приложении. Или добавьте его в настройках коннекторов приложения через «Add custom connector» и адрес коннектора выше.",
      c_phone_title: "Телефон",
      c_phone_text:
        "Отсканируйте QR-код ссылки для установки: она откроет claude.ai в браузере телефона. Войдите там и нажмите Add. Если приложение Claude на телефоне потом не предлагает комнату, пользуйтесь Claude в браузере телефона.",
      c_code_title: "Claude Code",
      c_code_text: "Выполните в терминале. Коннекторы, добавленные на claude.ai, тоже появляются в Claude Code.",
      c_plans_title: "Ограничения тарифов",
      c_plans_free: "Бесплатный тариф: один пользовательский коннектор. Если он уже есть, сначала удалите его или используйте команду cb join из локального пакета.",
      c_plans_team: "Team и Enterprise: добавить пользовательский коннектор может только владелец рабочего пространства; участники затем нажимают Connect.",
      c_unverified_title: "Что не проверено — прямо",
      c_unv_1: "Добавление коннектора внутри приложения Claude на телефоне: не проверено. Используйте ссылку для установки в браузере телефона.",
      c_unv_2: "Показывают ли приложения для телефона и компьютера коннектор, добавленный в вебе, сразу: нами не проверено.",
      c_unv_3: "Названия меню в Claude время от времени меняются; на вашем экране шаги могут называться иначе.",
      c_unv_4: "Ограничения тарифов взяты из документации Claude на 13.12.2026, а не из нашей проверки на каждом тарифе.",
      c_sources: "Источники: документация Claude о ссылках для установки пользовательских коннекторов и об их добавлении.",
      c_back_join: "Назад ко входу в комнату",
    },
  };

  const LANG_KEY = "cbr.lang";

  function getLang() {
    try {
      const v = root.localStorage && root.localStorage.getItem(LANG_KEY);
      if (v === "ru" || v === "en") return v;
    } catch { /* storage blocked: default */ }
    return "en";
  }

  function setLang(lang) {
    try {
      root.localStorage.setItem(LANG_KEY, lang);
    } catch { /* not remembered, still applied */ }
  }

  function t(key, vars, lang) {
    const l = lang || CBR.lang || "en";
    let s = (I18N[l] && I18N[l][key]) || I18N.en[key] || key;
    if (vars) for (const k of Object.keys(vars)) s = s.split("{" + k + "}").join(String(vars[k]));
    return s;
  }

  /** Fills [data-i18n] (textContent), [data-i18n-ph] (placeholder) and [data-i18n-aria] (aria-label). */
  function applyI18n(doc) {
    doc.documentElement.lang = CBR.lang;
    for (const node of doc.querySelectorAll("[data-i18n]")) node.textContent = t(node.getAttribute("data-i18n"));
    for (const node of doc.querySelectorAll("[data-i18n-ph]")) node.setAttribute("placeholder", t(node.getAttribute("data-i18n-ph")));
    for (const node of doc.querySelectorAll("[data-i18n-aria]")) node.setAttribute("aria-label", t(node.getAttribute("data-i18n-aria")));
  }

  CBR.I18N = I18N;
  CBR.lang = getLang();
  CBR.t = t;
  CBR.applyI18n = applyI18n;
  CBR.setLang = setLang;
})(globalThis);
