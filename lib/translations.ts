export type Lang = "es" | "en";

export const translations = {
  es: {
    nav: {
      badge: "En desarrollo desde Enero 2026",
    },
    hero: {
      titlePre: "Disciplina real para tu ",
      titleAccent: "trading",
      titlePost: ".",
      lead: "Diario de trading, cuentas y desafíos de prop firm, analítica y coaching automático — en una sola app. Funciona sin conexión desde el primer momento.",
      pills: ["📓 Diario de Trading", "🏆 Desafíos de Prop Firm", "📊 Analítica & Coaching"],
      langPill: "🌐 ES / EN",
      downloadBtn: "📲 Descargar la app",
      soon: "PRÓXIMAMENTE",
      downloadTitle: "Se activa cuando la app esté publicada en las tiendas",
      tryWebBtn: "🖥️ Probar en la web",
      storeSmall: "Disponible en",
      storeSoon: "PRÓXIMAMENTE",
      storeTitle: "Pronto estará publicada en Google Play",
      webPageBtn: "🌐 Página Web",
    },
    chart: {
      note: "Vista previa animada — velas generadas al azar, no representan mercado real.",
    },
    concept: {
      title: "Offline-first, online cuando lo necesitas",
      desc: "Toda la app corre localmente con SQLite desde el primer uso. La sincronización en la nube, el perfil público y las funciones premium se activan con la membresía.",
      offline: "Offline",
      online: "Online",
      offlineTitle: "Modo Local",
      offlineDesc:
        "Sin registro, sin servidor. Tus datos viven en SQLite dentro del dispositivo — pruebas la app completa desde el primer minuto.",
      onlineTitle: "Modo Membresía",
      onlineDesc:
        "Sincronización en la nube contra el backend en Node.js + PostgreSQL, perfil público compartible y respaldo automático entre dispositivos.",
    },
    demo: {
      title: "Probá el Quick Log",
      subtitle: "Registro exprés de un trade en segundos",
      win: "✅ WIN",
      loss: "❌ LOSS",
      be: "➖ B/E",
      trades: "trades",
      winRate: "win rate",
      pnl: "P&L simulado",
      hint: "Demo interactiva local — nada se guarda ni se envía a ningún servidor.",
    },
    features: {
      title: "Qué incluye",
      sub: "Construida para traders que quieren llevar control real de su operativa.",
      items: [
        {
          icon: "📓",
          title: "Diario de Trading",
          desc: "Registro detallado por operación: entrada, salida, riesgo, confluencias, emoción. Quick Log para registrar un trade en segundos.",
        },
        {
          icon: "🏆",
          title: "Cuentas & Desafíos",
          desc: "Administra múltiples cuentas y sigue las reglas de desafíos de prop firm (drawdown, objetivo, días mínimos) con salud en tiempo real.",
        },
        {
          icon: "🧠",
          title: "Analítica & Coaching",
          desc: "Insights automáticos, análisis multi-timeframe y logros que refuerzan hábitos de trading saludables.",
        },
        {
          icon: "🔒",
          title: "Seguridad",
          desc: "Login con huella, almacenamiento cifrado y autenticación propia contra un backend en Node.js + PostgreSQL. Sin conexión, el login pasa solo a modo local.",
        },
        {
          icon: "🧮",
          title: "Calculadora de Lote",
          desc: "Lote exacto según capital, % de riesgo y distancia al Stop Loss. En Android, burbuja flotante encima de MT4/MT5 o TradingView y widget de inicio (Kotlin + overlay).",
        },
        {
          icon: "📤",
          title: "Exportación",
          desc: "Exporta tu diario a CSV y genera reportes en PDF listos para compartir.",
        },
        {
          icon: "🎯",
          title: "ZenScore",
          desc: "Nota de 0 a 100 por cuenta que combina rentabilidad (profit factor) y disciplina: riesgo y stop loss, lotaje consistente, cumplimiento del plan de trading y drawdown. Una sola implementación en Dart para la app y el perfil público, con tests.",
        },
        {
          icon: "🌐",
          title: "Perfil Público",
          desc: "Comparte tu progreso con un perfil público opcional. Verificado con datos del broker: gratis con el reporte de MT4/MT5, o automático conectando tu cuenta en Elite y Unlimited.",
        },
        {
          icon: "🧪",
          title: "Demo y Backtesting",
          desc: "Cuentas Real, Fondeada, Demo y Backtest que nunca se mezclan: el dashboard y las analíticas muestran un tipo a la vez. Un coach evalúa la práctica (¿listo para pasar a real?, ¿la estrategia tiene ventaja?) y, en Elite y Unlimited, el perfil público la muestra con una etiqueta de práctica que decide el servidor y no se puede quitar.",
        },
        {
          icon: "🔔",
          title: "Recordatorios de práctica",
          desc: "Notificaciones locales programadas en el teléfono (sin servidor): avisos a los 2, 7 y 14 días sin registrar en backtest, demo o real (fondeada: 25, por la regla de inactividad de las firmas), con días basados en estudios de hábitos y pérdida de habilidades. Se reprograman al abrir la app o registrar un trade. Consejo diario para todos; los avisos, desde Pro.",
        },
        {
          icon: "📏",
          title: "Plan de Trading",
          desc: "Reglas contra la sobreoperación para todas las cuentas: operaciones por día, % de riesgo, pérdida diaria máxima y parar tras pérdidas seguidas. Al registrar un trade que rompe el plan avisa sin bloquear; el coach mide el cumplimiento (últimas 50 operaciones, por fecha del gráfico en backtest) y el ZenScore lo penaliza. Plan recomendado para todos, personalizable en Elite; se guarda en la nube y el perfil público usa el mismo plan.",
        },
        {
          icon: "🧠",
          title: "Mis Estrategias",
          desc: "Estrategias con nombre, descripción y checklist de entrada reordenable; al registrar un trade se elige (o se crea al momento), se marca el checklist y la app califica la ejecución de A a D. Estadísticas por estrategia en todas las cuentas desde Pro, y aviso de operaciones registradas sin estrategia. El servidor valida nombres únicos y, al renombrar, actualiza los trades.",
        },
        {
          icon: "🔗",
          title: "Notas relacionadas",
          desc: "Una nota se relaciona con operaciones de cualquier cuenta (real, fondeada, demo, backtest) desde un selector con filtros, y muestra su resumen (cantidad, % ganadas, resultado). Funciona offline: los ids locales se remapean al subir los trades.",
        },
        {
          icon: "📥",
          title: "Importar desde MetaTrader",
          desc: "Sube el reporte HTML de MT4/MT5 y se crean todos los trades (lotes, precios, SL/TP, comisión y swap) con vista previa. Sin duplicados (client_ref por ticket) y detectando los que ya se anotaron a mano. Parser propio en Node.js que no depende de la posición de las columnas.",
        },
        {
          icon: "🚩",
          title: "Errores y sesiones",
          desc: "Marca qué hiciste mal en cada trade (FOMO, moví el SL, entrada tardía…) y la app calcula cuánto te cuesta cada error y tu win rate con y sin errores. Desde Pro: resultados por sesión (Asia, Londres, Nueva York) y en R.",
        },
        {
          icon: "🗓️",
          title: "Revisión semanal y calendario",
          desc: "Cada domingo, tu semana en un vistazo: resultado, curva, R total, disciplina, mejor par, tu error más caro y una acción para la próxima. Calendario económico con las noticias fuertes de tus pares y avisos 15 min antes.",
        },
        {
          icon: "📲",
          title: "Compartir y referidos",
          desc: "Imagen del trade lista para grupos (captura, niveles, R:R, estrategia y análisis, con fondo premium) y de la revisión semanal. Programa Invita y gana: 7 días de Pro para los dos, con control de abuso por dispositivo.",
        },
      ],
    },
    news: {
      title: "Novedades",
      sub: "Las 3 últimas versiones y cómo se construyeron.",
      items: [
        { version: "1.4.114", title: "100 Logros de Perfil (Usuario) globales", points: ["25 logros globales de usuario con 4 categorías máximo (Bronce, Plata, Oro y Diamante) = 100 medallas nuevas en profile_achievement_ladders.dart.", "Agregan progreso entre todas tus cuentas activas (fondeadas, verificadas, días hábiles, Modo Escudo, capturas, revisiones y profit factor global).", "Selector Perfil (100) / Por Cuenta (100) unificado en AchievementsScreen."] },
        { version: "1.4.113", title: "Diagnóstico por intervalo, ejemplos reales e informe semanal", points: ["Filtro temporal (7 días, 30 días, 90 días y Todo) y ejemplos concretos de hasta 3 trades por fuga clicables hacia TradeReviewScreen (Pro+).", "Integración del diagnóstico de fugas dentro de WeeklyReviewScreen acotado al rango exacto de cada semana o mes.", "Actualización de la Guía de la app y nuevas definiciones en Glosario (tilt, revenge trading, overtrading, promediar en contra y rollover)."] },
        { version: "1.4.112", title: "Modo Escudo, diagnóstico de fugas y OCR de TradingView", points: ["Diagnóstico automático en Dart (leak_diagnosis.dart) que detecta días de tilt, ráfagas intentando atrapar retrocesos, pares sangrantes, franjas horarias malas y trades sin estrategia o SL.", "Modo Escudo en el plan de trading (JSONB compatible sin migración): candado de sesión sincronizado con la burbuja flotante vía SharedPreferences, horarios UTC prohibidos, SL/estrategia obligatorios y límites por par.", "Lector OCR local offline en Android/iOS (google_mlkit_text_recognition tras import condicional) que extrae dirección, entrada, TP y SL desde capturas de TradingView."] },
      ],
    },
    pricing: {
      title: "Niveles de Membresía",
      sub: "Empezá gratis. Subí de nivel a medida que tu operativa crece.",
      note: "El plan Free incluye diario de trading, cuentas y desafíos de prop firm sin costo, para siempre.",
      tiers: [
        {
          icon: "🔓",
          name: "Free",
          featured: false,
          features: ["Hasta 2 cuentas de trading", "Diario de trading ilimitado", "Desafíos de prop firm", "ZenScore y verificación de tu cuenta", "1 estrategia, 10 notas y 1 consejo del Coach IA", "Importa tus trades de MT4/MT5 (hasta 50 por reporte), revisión semanal y calendario económico", "Logros nivel Bronce"],
        },
        {
          icon: "📈",
          name: "Pro",
          featured: false,
          features: ["Todo lo del plan Free", "Hasta 5 cuentas de trading", "Analíticas avanzadas y Coach IA completo", "Diagnóstico de fugas por intervalo (7d/30d/90d) con ejemplos reales", "Estrategias ilimitadas con estadísticas", "50 notas y destaca las importantes con ★", "Calculadora de lote ilimitada con burbuja flotante y widget", "Importación ilimitada, revisión mensual y avisos antes de noticias fuertes", "Análisis por sesión (Asia, Londres, Nueva York) y en R", "Logros hasta nivel Plata"],
        },
        {
          icon: "🏅",
          name: "Elite",
          featured: true,
          features: ["Todo lo de Pro", "Hasta 15 cuentas de trading", "Notas ilimitadas", "Seguimiento emocional por trade", "Los 100 logros: Oro, Platino y Diamante", "Plan de trading personalizado (cuenta en tu ZenScore)", "Exportar reportes a PDF", "Publica tus cuentas demo y de backtesting"],
        },
        {
          icon: "♾️",
          name: "Unlimited",
          featured: false,
          features: ["Todo lo de Elite", "Cuentas de trading ilimitadas", "Análisis multi-timeframe", "Acceso ilimitado y sin conexión a toda la App"],
        },
      ],
    },
    footer: {
      credit: "Desarrollado por Airan Bracamonte",
      copyright: "© 2026 Airan Bracamonte. ZenTrader™ — Todos los derechos reservados.",
      code: "🐙 Ver README en GitHub →",
    },
  },
  en: {
    nav: {
      badge: "In development since January 2026",
    },
    hero: {
      titlePre: "Real discipline for your ",
      titleAccent: "trading",
      titlePost: ".",
      lead: "Trading journal, accounts, and prop firm challenges, analytics and automatic coaching — all in one app. Works offline from the very first moment.",
      pills: ["📓 Trading Journal", "🏆 Prop Firm Challenges", "📊 Analytics & Coaching"],
      langPill: "🌐 ES / EN",
      downloadBtn: "📲 Download the app",
      soon: "COMING SOON",
      downloadTitle: "Activates once the app is published in the app stores",
      tryWebBtn: "🖥️ Try it on the web",
      storeSmall: "Get it on",
      storeSoon: "COMING SOON",
      storeTitle: "Coming soon to Google Play",
      webPageBtn: "🌐 Website",
    },
    chart: {
      note: "Animated preview — candles are randomly generated and do not represent a real market.",
    },
    concept: {
      title: "Offline-first, online when you need it",
      desc: "The whole app runs locally with SQLite from the very first use. Cloud sync, the public profile, and premium features are unlocked with membership.",
      offline: "Offline",
      online: "Online",
      offlineTitle: "Local Mode",
      offlineDesc:
        "No sign-up, no server. Your data lives in SQLite on your device — you get the full app experience from minute one.",
      onlineTitle: "Membership Mode",
      onlineDesc:
        "Cloud sync against a Node.js + PostgreSQL backend, a shareable public profile, and automatic backup across devices.",
    },
    demo: {
      title: "Try Quick Log",
      subtitle: "Log a trade in seconds",
      win: "✅ WIN",
      loss: "❌ LOSS",
      be: "➖ B/E",
      trades: "trades",
      winRate: "win rate",
      pnl: "simulated P&L",
      hint: "Local interactive demo — nothing is saved or sent to any server.",
    },
    features: {
      title: "What's included",
      sub: "Built for traders who want real control over their trading.",
      items: [
        {
          icon: "📓",
          title: "Trading Journal",
          desc: "Detailed record per trade: entry, exit, risk, confluences, emotion. Quick Log to record a trade in seconds.",
        },
        {
          icon: "🏆",
          title: "Accounts & Challenges",
          desc: "Manage multiple accounts and track prop firm challenge rules (drawdown, target, minimum days) with real-time health.",
        },
        {
          icon: "🧠",
          title: "Analytics & Coaching",
          desc: "Automatic insights, multi-timeframe analysis, and achievements that reinforce healthy trading habits.",
        },
        {
          icon: "🔒",
          title: "Security",
          desc: "Fingerprint login, encrypted storage, and custom authentication against a Node.js + PostgreSQL backend. Offline, login switches to local mode automatically.",
        },
        {
          icon: "🧮",
          title: "Lot Size Calculator",
          desc: "Exact lot size from capital, risk % and Stop Loss distance. On Android, a floating bubble over MT4/MT5 or TradingView and a home screen widget (Kotlin + overlay).",
        },
        {
          icon: "📤",
          title: "Export",
          desc: "Export your journal to CSV and generate ready-to-share PDF reports.",
        },
        {
          icon: "🎯",
          title: "ZenScore",
          desc: "A 0–100 score per account combining profitability (profit factor) and discipline: risk and stop loss, consistent lot sizing, trading-plan compliance, and drawdown. One Dart implementation shared by the app and the public profile, with tests.",
        },
        {
          icon: "🌐",
          title: "Public Profile",
          desc: "Share your progress with an optional public profile. Verified with broker data: free with your MT4/MT5 report, or automatic by connecting your account on Elite and Unlimited.",
        },
        {
          icon: "🧪",
          title: "Demo & Backtesting",
          desc: "Real, Funded, Demo and Backtest accounts that never mix: the dashboard and analytics show one type at a time. A coach grades practice (ready to go live? does the strategy have an edge?) and, on Elite and Unlimited, the public profile shows it with a practice label set by the server that can't be removed.",
        },
        {
          icon: "🔔",
          title: "Practice reminders",
          desc: "Local notifications scheduled on the phone (no server): alerts at 2, 7 and 14 days without logging in backtest, demo or live (funded: 25, because of prop firms' inactivity rules), with days based on habit and skill-decay research. They are rescheduled when the app opens or a trade is logged. Daily tip for everyone; alerts from Pro up.",
        },
        {
          icon: "📏",
          title: "Trading Plan",
          desc: "Anti-overtrading rules for every account: trades per day, % risk, max daily loss and stopping after a losing streak. Logging a trade that breaks the plan warns without blocking; the coach measures compliance (last 50 trades, by chart date in backtest) and the ZenScore penalizes it. Recommended plan for everyone, customizable on Elite; stored in the cloud and the public profile uses the same plan.",
        },
        {
          icon: "🧠",
          title: "My Strategies",
          desc: "Strategies with a name, description and a reorderable entry checklist; logging a trade picks one (or creates it on the spot), ticks the checklist and grades execution A to D. Per-strategy stats across every account from Pro up, plus a warning for trades logged without a strategy. The server enforces unique names and renames update existing trades.",
        },
        {
          icon: "🔗",
          title: "Linked notes",
          desc: "A note links to trades from any account (live, funded, demo, backtest) through a filterable picker and shows their summary (count, win rate, result). Works offline: local ids are remapped when trades upload.",
        },
        {
          icon: "📥",
          title: "Import from MetaTrader",
          desc: "Upload the MT4/MT5 HTML report and every trade is created (lots, prices, SL/TP, commission and swap) with a preview. No duplicates (client_ref per ticket) and manually logged trades are detected. Custom Node.js parser that does not rely on column positions.",
        },
        {
          icon: "🚩",
          title: "Mistakes & sessions",
          desc: "Mark what you did wrong on each trade (FOMO, moved my SL, late entry…) and the app calculates how much each mistake costs you and your win rate with and without mistakes. From Pro: results by session (Asia, London, New York) and in R.",
        },
        {
          icon: "🗓️",
          title: "Weekly review & calendar",
          desc: "Every Sunday, your week at a glance: result, curve, total R, discipline, best pair, your most expensive mistake and one action for next week. Economic calendar with high-impact news for your pairs and alerts 15 min before.",
        },
        {
          icon: "📲",
          title: "Sharing & referrals",
          desc: "Trade image ready for groups (screenshot, levels, R:R, strategy and analysis, with a premium background) and weekly review image. Invite & earn program: 7 days of Pro for both, with per-device abuse control.",
        },
      ],
    },
    news: {
      title: "What's new",
      sub: "The last 3 releases and how they were built.",
      items: [
        { version: "1.4.114", title: "100 Global Profile (User) Achievements", points: ["25 global user achievements with up to 4 tiers (Bronze, Silver, Gold, Diamond) = 100 new medals in profile_achievement_ladders.dart.", "Aggregates progress across all active accounts (funded/verified accounts, weekday streaks, Shield Mode, screenshots, reviews, and global profit factor).", "Unified Profile (100) / Per Account (100) switcher in AchievementsScreen."] },
        { version: "1.4.113", title: "Interval leak diagnosis, real trade examples & weekly report", points: ["Time-window filter (7 days, 30 days, 90 days, All) and up to 3 clickable example trades per leak opening TradeReviewScreen (Pro+).", "Per-period leak diagnosis embedded in WeeklyReviewScreen scoped to each week or month.", "Updated in-app Guide and new Glossary entries (tilt, revenge trading, overtrading, averaging down, and rollover)."] },
        { version: "1.4.112", title: "Shield Mode, leak diagnosis & TradingView OCR", points: ["Automatic Dart diagnosis (leak_diagnosis.dart) spotting tilt days, rapid reversal-catching bursts, bleeding pairs, bad UTC windows, and trades missing a strategy or SL.", "Shield Mode in the trading plan (backward-compatible JSONB with no SQL migration): session lock synced to the floating bubble via SharedPreferences, blocked UTC windows, mandatory SL/strategy, and per-pair caps.", "Free offline OCR reader on Android/iOS (google_mlkit_text_recognition behind a conditional import) extracting direction, entry, TP, and SL from TradingView screenshots."] },
      ],
    },
    pricing: {
      title: "Membership Tiers",
      sub: "Start for free. Level up as your trading grows.",
      note: "The Free plan includes trading journal, accounts, and prop firm challenges at no cost, forever.",
      tiers: [
        {
          icon: "🔓",
          name: "Free",
          featured: false,
          features: ["Up to 2 trading accounts", "Unlimited trading journal", "Prop firm challenges", "ZenScore and account verification", "1 strategy, 10 notes and 1 AI Coach tip", "Import your MT4/MT5 trades (up to 50 per report), weekly review and economic calendar", "Bronze level achievements"],
        },
        {
          icon: "📈",
          name: "Pro",
          featured: false,
          features: ["Everything in Free", "Up to 5 trading accounts", "Advanced analytics and full AI Coach", "Leak diagnosis by interval (7d/30d/90d) with real example trades", "Unlimited strategies with stats", "50 notes and star the important ones ★", "Unlimited lot calculator with floating bubble and widget", "Unlimited import, monthly review and alerts before high-impact news", "Analysis by session (Asia, London, New York) and in R", "Achievements up to Silver level"],
        },
        {
          icon: "🏅",
          name: "Elite",
          featured: true,
          features: ["Everything in Pro", "Up to 15 trading accounts", "Unlimited notes", "Emotion tracking per trade", "All 100 achievements: Gold, Platinum and Diamond", "Custom trading plan (counts toward your ZenScore)", "Export reports to PDF", "Publish your demo and backtesting accounts"],
        },
        {
          icon: "♾️",
          name: "Unlimited",
          featured: false,
          features: ["Everything in Elite", "Unlimited trading accounts", "Multi-timeframe analysis", "Unlimited, offline access to the whole app"],
        },
      ],
    },
    footer: {
      credit: "Built by Airan Bracamonte",
      copyright: "© 2026 Airan Bracamonte. ZenTrader™ — All rights reserved.",
      code: "🐙 View README on GitHub →",
    },
  },
} as const;
