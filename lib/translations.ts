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
      lead: "La app que te alerta cuando estás por quemar tu cuenta fondeada o personal por sobreoperar y revenge trading.",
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
          icon: "🪙",
          title: "Escáner Cripto USDT (ZenCripto)",
          desc: "Filtro cuantitativo 0–100% conectado a Binance + CoinGecko (proxy cacheado en Node.js) que evalúa liquidez, acumulación lateral Wyckoff 30D, anomalías de volumen (>=3x), salud de suministro y niveles de soporte, resistencia y SL, con auto-descarte en 0% tras pumps >=50% en 48h. Incluido en Elite y Unlimited.",
        },
        {
          icon: "📱",
          title: "Widgets Interactivos Android",
          desc: "3 widgets nativos multi-slide en Kotlin (ViewFlipper) sincronizados desde Flutter con accesos directos: ZenTrader (Lote + Escudo), ZenCripto (score y niveles USDT) y ZenPulse (ZenScore, cuenta activa y medallas de perfil).",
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
        { version: "1.4.144", title: "Resumen principal guiado por Auditadas", points: ["Tasa de acierto, semanal, mensual, V/P/BE/Abiertas, total de trades y ZenScore ahora se calculan por defecto con las operaciones auditadas, con píldora rápida para alternar a Reales sin ocultar el balance real."] },
        { version: "1.4.143", title: "Auditoría global, trades translúcidos y PDF con nombre", points: ["El selector Auditadas (por defecto) / Reales ahora controla métricas, opacidad y etiquetas en cada trade irregular y el PDF exportado (ZenTrader_Auditado_<Cuenta>_<Fecha>.pdf), con traducción ES/EN."] },
        { version: "1.4.142", title: "Auditoría de ejecución (Reales vs. Auditadas) y alias NQ", points: ["Nueva tarjeta de auditoría por cuenta (SIN_SL, APILAMIENTO, COBERTURA_1M, RIESGO_FUERA_RANGO) manteniendo siempre visible el balance real, más soporte completo de alias NQ/US100/USTEC/NDX."] },
        { version: "1.4.141", title: "Chips y selectores adaptados a cada tema", points: ["Todos los FilterChip, ChoiceChip y SegmentedButton (Monitoring Zone, Onboarding 60s y resto de la app) ahora siguen el color del tema activo."] },
        { version: "1.4.140", title: "Auto-Radar en 3 modos, guía verificada y pestañas", points: ["Selector Conservador ($5M+), Oportunidades ($1M+) y Micro-caps ($300K+) con hasta 120 pares escaneados, Top 30, guía paso a paso y ficha organizada en 4 pestañas."] },
        { version: "1.4.139", title: "Mis Facturas por membresía y PDF local", points: ["Historial de comprobantes con estilo propio por plan (Unlimited en dorado), soporte de add-ons, vencimiento infinito (∞) y descarga de PDF generada en tu dispositivo sin cargar el servidor."] },
        { version: "1.4.138", title: "Carrito con Add-ons (Auto-Sync Cloud e IA)", points: ["Checkout modular estilo cuenta de fondeo para combinar tu plan con Auto-Sync Cloud MT4/MT5 (+$12/mes por cuenta) y Pregúntale a tu Diario IA (+$5/mes) en una sola factura."] },
        { version: "1.4.137", title: "Onboarding de 60s, EA MT5 propio y Creadores / Academia B2B", points: ["Asistente inicial de 3 pasos (cuenta, primer trade OCR/CSV/exprés y diagnóstico Coach IA), código EA ZenTraderSync.mq5 listo para copiar y sección de Creadores & Plan Academia B2B."] },
        { version: "1.4.136", title: "Nueva etiqueta «Mal análisis» en «¿Qué falló?»", points: ["Permite marcar errores de lectura/análisis al registrar o revisar un trade y medir cuánto cuestan en tus métricas de disciplina."] },
        { version: "1.4.135", title: "Bandeja de Alertas (🔔) y Rutina Pre-Sesión de 30s (Pro+)", points: ["Historial interno de alertas recientes desde la campana del Inicio y rutina rápida Pre-Sesión (Modo Escudo, noticias de alto impacto, BTC 24h y checklist mental) incluida desde Pro."] },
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
          features: ["Todo lo de Pro", "Hasta 15 cuentas de trading", "Notas ilimitadas", "Seguimiento emocional por trade", "Los 100 logros: Oro, Platino y Diamante", "Plan de trading personalizado (cuenta en tu ZenScore)", "Exportar reportes a PDF", "Publica tus cuentas demo y de backtesting", "Escáner Cripto USDT y widget ZenCripto"],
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
      lead: "The app that warns you before you blow your funded or personal account due to overtrading and revenge trading.",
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
          icon: "🪙",
          title: "USDT Crypto Screener (ZenCripto)",
          desc: "0–100% quantitative screener backed by Binance + CoinGecko (cached Node.js proxy) evaluating liquidity, 30D Wyckoff range, >=3x volume anomalies, supply health, and support/resistance/SL levels, with 0% auto-discard after >=50% 48h pumps. Included in Elite and Unlimited.",
        },
        {
          icon: "📱",
          title: "Interactive Android Widgets",
          desc: "3 native multi-slide Kotlin widgets (ViewFlipper) synced from Flutter with interactive deep links: ZenTrader (Lot + Shield), ZenCripto (USDT score & levels), and ZenPulse (ZenScore, active account & profile medals).",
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
        { version: "1.4.144", title: "Summary banner synced to Audited mode", points: ["Win rate, weekly/monthly return, W/L/BE/Open, total trades, and ZenScore now default to audited trades with a quick badge to switch to Real while keeping real balance intact."] },
        { version: "1.4.143", title: "Global audit mode, dimmed rows & named PDFs", points: ["The Audited (default) / Real toggle now syncs metrics, dimmed irregular trade rows & tags, and PDF export (ZenTrader_Audited_<Account>_<Date>.pdf), with full ES/EN translation."] },
        { version: "1.4.142", title: "Execution Audit (Real vs. Audited) & NQ aliases", points: ["New per-account audit card (SIN_SL, APILAMIENTO, COBERTURA_1M, RIESGO_FUERA_RANGO) keeping real balance intact, plus full NQ/US100/USTEC/NDX index alias support."] },
        { version: "1.4.141", title: "Theme-aware chips & selectors", points: ["All FilterChip, ChoiceChip, and SegmentedButton controls (Monitoring Zone, 60s Onboarding, and app-wide) now follow the active theme accent."] },
        { version: "1.4.140", title: "3-mode Auto-Radar, verified guide & tabbed view", points: ["Conservative ($5M+), Opportunities ($1M+), and Micro-caps ($300K+) modes scanning up to 120 pairs with Top 30 results, step-by-step confirmation guide, and 4-tab coin view."] },
        { version: "1.4.139", title: "Tier-styled Invoices & Local PDF", points: ["Invoice history styled per membership tier (golden Unlimited), add-ons breakdown, infinity expiration (∞) for lifetime plans, and client-side PDF export with zero server load."] },
        { version: "1.4.138", title: "Modular Cart with Add-ons (Cloud Auto-Sync & AI)", points: ["Prop-firm-style modular checkout to combine your plan with Auto-Sync Cloud MT4/MT5 (+$12/mo per account) and Ask your Journal AI (+$5/mo) in one invoice."] },
        { version: "1.4.137", title: "60s Onboarding, Built-in MT5 EA & Creators / B2B Academy", points: ["3-step new-user wizard (account, first OCR/CSV/express trade & Coach diagnosis), copy-ready ZenTraderSync.mq5 EA code, and Creators & B2B Academy Plan section."] },
        { version: "1.4.136", title: "New «Bad analysis» tag in «What went wrong?»", points: ["Track analysis mistakes when logging or reviewing trades to measure their exact cost in your discipline analytics."] },
        { version: "1.4.135", title: "In-App Alerts Inbox (🔔) & 30s Pre-Session Routine (Pro+)", points: ["Local alerts history accessible from the Dashboard bell plus a 30s Pre-Session routine (Shield Mode, high-impact news, BTC 24h pulse, and mental checklist) for Pro+."] },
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
          features: ["Everything in Pro", "Up to 15 trading accounts", "Unlimited notes", "Emotion tracking per trade", "All 100 achievements: Gold, Platinum and Diamond", "Custom trading plan (counts toward your ZenScore)", "Export reports to PDF", "Publish your demo and backtesting accounts", "USDT Crypto Screener & ZenCripto widget"],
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
