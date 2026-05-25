import SwiftUI

final class LocalizationManager: ObservableObject {
    static let shared = LocalizationManager()

    @Published var locale: String

    static let supportedLocales = ["tr", "en", "ja", "ko", "de", "pt-BR", "zh-CN"]

    static let localeNames: [String: String] = [
        "tr": "Türkçe", "en": "English", "ja": "日本語",
        "ko": "한국어", "de": "Deutsch", "pt-BR": "Português", "zh-CN": "中文",
    ]

    static let localeFlags: [String: String] = [
        "tr": "🇹🇷", "en": "🇺🇸", "ja": "🇯🇵",
        "ko": "🇰🇷", "de": "🇩🇪", "pt-BR": "🇧🇷", "zh-CN": "🇨🇳",
    ]

    init() {
        if let stored = UserDefaults.standard.string(forKey: "vela_locale") {
            locale = stored
        } else {
            let lang = Locale.current.language.languageCode?.identifier ?? "en"
            switch lang {
            case "tr": locale = "tr"
            case "ja": locale = "ja"
            case "ko": locale = "ko"
            case "de": locale = "de"
            case "pt": locale = "pt-BR"
            case "zh": locale = "zh-CN"
            default:   locale = "en"
            }
        }
    }

    func setLocale(_ l: String) {
        locale = l
        UserDefaults.standard.set(l, forKey: "vela_locale")
    }

    func t(_ key: String) -> String {
        translations[locale]?[key] ?? translations["en"]?[key] ?? key
    }

    // swiftlint:disable line_length
    private let translations: [String: [String: String]] = [
        "tr": [
            "mode_focus": "Odak", "mode_shortBreak": "Kısa Mola", "mode_longBreak": "Uzun Mola", "mode_custom": "Özel",
            "settings": "Ayarlar", "durations": "Süreler", "language": "Dil", "close": "Kapat",
            "unit_min": "dk", "unit_days": "gün",
            "tasks": "Görevler", "new_task": "Yeni görev...",
            "no_tasks": "Henüz görev yok. Bir tane ekle!", "completed": "Tamamlanan",
            "stats": "İstatistikler", "today": "Bugün", "minutes": "Dakika", "streak": "Seri",
            "this_week": "Bu hafta", "focus_sessions": "odak", "clear_history": "Geçmişi temizle",
            "tagline": "Odaklanmanın ritmi.", "next": "İleri", "start_cta": "Hadi Başlayalım",
            "pomodoro_title": "Pomodoro Tekniği",
            "pomodoro_desc": "25 dk derin odak,\nardından kısa bir mola.\nDöngü seni verimli tutar.",
            "focus_label": "Odak", "long_break_label": "Uzun\nMola",
            "themes_title": "Kendi Ritminle Odaklan",
            "themes_desc": "25+ tema ile her seans farklı.\nGörevlerini takip et, serisini kır.",
            "example_task1": "Proje sunumunu hazırla", "example_task2": "Kod review tamamla",
            "ready_title": "Hazır mısın?",
            "ready_desc": "İlk odak seansına başla.\nHer gün biraz daha ileri.",
            "notif_break_title": "Mola bitti! 🍅", "notif_break_body": "Odak zamanı başlıyor.",
            "notif_focus_title": "Odak tamamlandı! ☕", "notif_focus_body": "Kısa bir mola hak ettin.",
            "theme_candle": "Eriyen Mum", "theme_hourglass": "Kum Saati", "theme_origami": "Origami",
            "theme_tree": "Büyüyen Ağaç", "theme_lava": "Lav Lambası", "theme_vinyl": "Dönen Plak",
            "theme_bomb": "Saatli Bomba", "theme_blackhole": "Kara Delik", "theme_gears": "Mekanik Çarklar",
            "theme_space": "Uzay Görevi", "theme_battery": "Zihinsel Şarj", "theme_blocks": "Düşen Bloklar",
            "theme_construction": "İzometrik İnşaat", "theme_icecube": "Eriyen Buz", "theme_volcano": "Uyanan Volkan",
            "theme_jellyfish": "Derin Deniz", "theme_potion": "Büyülü İksir", "theme_cyberpunk": "Neon Şehir",
            "theme_prism": "Işık Yansıması", "theme_rubik": "Zeka Küpü", "theme_zen": "Zen Bahçesi",
            "theme_maze": "Mini Labirent", "theme_aurora": "Kutup Işığı", "theme_fireflies": "Ateş Böcekleri",
            "theme_dna": "DNA Sarmalı",
        ],
        "en": [
            "mode_focus": "Focus", "mode_shortBreak": "Short Break", "mode_longBreak": "Long Break", "mode_custom": "Custom",
            "settings": "Settings", "durations": "Durations", "language": "Language", "close": "Close",
            "unit_min": "min", "unit_days": "day",
            "tasks": "Tasks", "new_task": "New task...",
            "no_tasks": "No tasks yet. Add one!", "completed": "Completed",
            "stats": "Statistics", "today": "Today", "minutes": "Minutes", "streak": "Streak",
            "this_week": "This Week", "focus_sessions": "focus", "clear_history": "Clear history",
            "tagline": "The rhythm of focus.", "next": "Next", "start_cta": "Let's Go",
            "pomodoro_title": "Pomodoro Technique",
            "pomodoro_desc": "25 min deep focus,\nthen a short break.\nThe cycle keeps you productive.",
            "focus_label": "Focus", "long_break_label": "Long\nBreak",
            "themes_title": "Focus on Your Terms",
            "themes_desc": "A different theme each session.\nTrack tasks, build your streak.",
            "example_task1": "Prepare project presentation", "example_task2": "Complete code review",
            "ready_title": "Ready?",
            "ready_desc": "Start your first focus session.\nA little further every day.",
            "notif_break_title": "Break's over! 🍅", "notif_break_body": "Focus time begins.",
            "notif_focus_title": "Focus done! ☕", "notif_focus_body": "You've earned a short break.",
            "theme_candle": "Melting Candle", "theme_hourglass": "Hourglass", "theme_origami": "Origami",
            "theme_tree": "Growing Tree", "theme_lava": "Lava Lamp", "theme_vinyl": "Spinning Vinyl",
            "theme_bomb": "Timed Bomb", "theme_blackhole": "Black Hole", "theme_gears": "Mechanical Gears",
            "theme_space": "Space Mission", "theme_battery": "Mind Charge", "theme_blocks": "Falling Blocks",
            "theme_construction": "Isometric Build", "theme_icecube": "Melting Ice", "theme_volcano": "Awakening Volcano",
            "theme_jellyfish": "Deep Sea", "theme_potion": "Magic Potion", "theme_cyberpunk": "Neon City",
            "theme_prism": "Light Refraction", "theme_rubik": "Mind Cube", "theme_zen": "Zen Garden",
            "theme_maze": "Mini Maze", "theme_aurora": "Northern Lights", "theme_fireflies": "Fireflies",
            "theme_dna": "DNA Helix",
        ],
        "ja": [
            "mode_focus": "集中", "mode_shortBreak": "短い休憩", "mode_longBreak": "長い休憩", "mode_custom": "カスタム",
            "settings": "設定", "durations": "時間設定", "language": "言語", "close": "閉じる",
            "unit_min": "分", "unit_days": "日",
            "tasks": "タスク", "new_task": "新しいタスク...",
            "no_tasks": "タスクがありません。追加してください！", "completed": "完了",
            "stats": "統計", "today": "今日", "minutes": "分", "streak": "連続",
            "this_week": "今週", "focus_sessions": "集中", "clear_history": "履歴を消去",
            "tagline": "集中のリズム。", "next": "次へ", "start_cta": "始めましょう",
            "pomodoro_title": "ポモドーロ・テクニック",
            "pomodoro_desc": "25分の深い集中、\nその後短い休憩。\nサイクルが生産性を保つ。",
            "focus_label": "集中", "long_break_label": "長い\n休憩",
            "themes_title": "自分のリズムで集中",
            "themes_desc": "毎回異なるテーマ。\nタスクを追跡し、連続記録を作ろう。",
            "example_task1": "プロジェクト発表を準備する", "example_task2": "コードレビューを完了する",
            "ready_title": "準備はいい？",
            "ready_desc": "最初の集中セッションを始めよう。\n毎日少しずつ前進。",
            "notif_break_title": "休憩終了！🍅", "notif_break_body": "集中時間の始まりです。",
            "notif_focus_title": "集中完了！☕", "notif_focus_body": "休憩を取りましょう。",
            "theme_candle": "溶けるキャンドル", "theme_hourglass": "砂時計", "theme_origami": "折り紙",
            "theme_tree": "育つ木", "theme_lava": "ラバランプ", "theme_vinyl": "回転するレコード",
            "theme_bomb": "時限爆弾", "theme_blackhole": "ブラックホール", "theme_gears": "機械歯車",
            "theme_space": "宇宙ミッション", "theme_battery": "マインドチャージ", "theme_blocks": "落下するブロック",
            "theme_construction": "等角建設", "theme_icecube": "溶ける氷", "theme_volcano": "目覚める火山",
            "theme_jellyfish": "深海", "theme_potion": "魔法薬", "theme_cyberpunk": "ネオン都市",
            "theme_prism": "光の屈折", "theme_rubik": "マインドキューブ", "theme_zen": "禅の庭",
            "theme_maze": "ミニ迷路", "theme_aurora": "オーロラ", "theme_fireflies": "ホタル",
            "theme_dna": "DNAヘリックス",
        ],
        "ko": [
            "mode_focus": "집중", "mode_shortBreak": "짧은 휴식", "mode_longBreak": "긴 휴식", "mode_custom": "사용자 설정",
            "settings": "설정", "durations": "시간 설정", "language": "언어", "close": "닫기",
            "unit_min": "분", "unit_days": "일",
            "tasks": "할 일", "new_task": "새 할 일...",
            "no_tasks": "할 일이 없습니다. 추가해보세요!", "completed": "완료됨",
            "stats": "통계", "today": "오늘", "minutes": "분", "streak": "연속",
            "this_week": "이번 주", "focus_sessions": "집중", "clear_history": "기록 지우기",
            "tagline": "집중의 리듬.", "next": "다음", "start_cta": "시작해요",
            "pomodoro_title": "포모도로 기법",
            "pomodoro_desc": "25분 깊은 집중,\n그 후 짧은 휴식.\n사이클이 생산성을 유지해줍니다.",
            "focus_label": "집중", "long_break_label": "긴\n휴식",
            "themes_title": "나만의 리듬으로 집중",
            "themes_desc": "매 세션마다 다른 테마.\n할 일을 추적하고, 연속 기록을 쌓으세요.",
            "example_task1": "프로젝트 발표 준비하기", "example_task2": "코드 리뷰 완료하기",
            "ready_title": "준비됐나요?",
            "ready_desc": "첫 번째 집중 세션을 시작하세요.\n매일 조금씩 앞으로.",
            "notif_break_title": "휴식 끝！🍅", "notif_break_body": "집중 시간이 시작됩니다.",
            "notif_focus_title": "집중 완료！☕", "notif_focus_body": "짧은 휴식을 취하세요.",
            "theme_candle": "녹는 촛불", "theme_hourglass": "모래시계", "theme_origami": "종이접기",
            "theme_tree": "자라는 나무", "theme_lava": "용암 램프", "theme_vinyl": "돌아가는 레코드",
            "theme_bomb": "시한폭탄", "theme_blackhole": "블랙홀", "theme_gears": "기계 톱니바퀴",
            "theme_space": "우주 임무", "theme_battery": "마음 충전", "theme_blocks": "떨어지는 블록",
            "theme_construction": "아이소메트릭 건설", "theme_icecube": "녹는 얼음", "theme_volcano": "깨어나는 화산",
            "theme_jellyfish": "심해", "theme_potion": "마법 물약", "theme_cyberpunk": "네온 도시",
            "theme_prism": "빛의 굴절", "theme_rubik": "마인드 큐브", "theme_zen": "선 정원",
            "theme_maze": "미니 미로", "theme_aurora": "오로라", "theme_fireflies": "반딧불이",
            "theme_dna": "DNA 나선",
        ],
        "de": [
            "mode_focus": "Fokus", "mode_shortBreak": "Kurze Pause", "mode_longBreak": "Lange Pause", "mode_custom": "Benutzerdefiniert",
            "settings": "Einstellungen", "durations": "Zeiten", "language": "Sprache", "close": "Schließen",
            "unit_min": "Min", "unit_days": "Tag",
            "tasks": "Aufgaben", "new_task": "Neue Aufgabe...",
            "no_tasks": "Keine Aufgaben. Füge eine hinzu!", "completed": "Erledigt",
            "stats": "Statistiken", "today": "Heute", "minutes": "Minuten", "streak": "Serie",
            "this_week": "Diese Woche", "focus_sessions": "Fokus", "clear_history": "Verlauf löschen",
            "tagline": "Der Rhythmus der Konzentration.", "next": "Weiter", "start_cta": "Los geht's",
            "pomodoro_title": "Pomodoro-Technik",
            "pomodoro_desc": "25 Min tiefe Konzentration,\ndann eine kurze Pause.\nDer Zyklus hält dich produktiv.",
            "focus_label": "Fokus", "long_break_label": "Lange\nPause",
            "themes_title": "Fokussier dich auf deine Art",
            "themes_desc": "Jeden Sitzung ein anderes Thema.\nVerfolge Aufgaben, baue Serien auf.",
            "example_task1": "Projektpräsentation vorbereiten", "example_task2": "Code-Review abschließen",
            "ready_title": "Bereit?",
            "ready_desc": "Starte deine erste Fokus-Sitzung.\nJeden Tag ein bisschen weiter.",
            "notif_break_title": "Pause vorbei! 🍅", "notif_break_body": "Fokuszeit beginnt.",
            "notif_focus_title": "Fokus abgeschlossen! ☕", "notif_focus_body": "Du hast eine Pause verdient.",
            "theme_candle": "Schmelzende Kerze", "theme_hourglass": "Sanduhr", "theme_origami": "Origami",
            "theme_tree": "Wachsender Baum", "theme_lava": "Lavalampe", "theme_vinyl": "Drehende Schallplatte",
            "theme_bomb": "Zeitbombe", "theme_blackhole": "Schwarzes Loch", "theme_gears": "Mechanische Zahnräder",
            "theme_space": "Weltraummission", "theme_battery": "Geistliche Aufladung", "theme_blocks": "Fallende Blöcke",
            "theme_construction": "Isometrischer Bau", "theme_icecube": "Schmelzendes Eis", "theme_volcano": "Erwachender Vulkan",
            "theme_jellyfish": "Tiefsee", "theme_potion": "Zaubertrank", "theme_cyberpunk": "Neonstadt",
            "theme_prism": "Lichtbrechung", "theme_rubik": "Gedankenwürfel", "theme_zen": "Zen-Garten",
            "theme_maze": "Miniatur-Labyrinth", "theme_aurora": "Nordlichter", "theme_fireflies": "Glühwürmchen",
            "theme_dna": "DNA-Helix",
        ],
        "pt-BR": [
            "mode_focus": "Foco", "mode_shortBreak": "Pausa Curta", "mode_longBreak": "Pausa Longa", "mode_custom": "Personalizado",
            "settings": "Configurações", "durations": "Durações", "language": "Idioma", "close": "Fechar",
            "unit_min": "min", "unit_days": "dia",
            "tasks": "Tarefas", "new_task": "Nova tarefa...",
            "no_tasks": "Sem tarefas ainda. Adicione uma!", "completed": "Concluídas",
            "stats": "Estatísticas", "today": "Hoje", "minutes": "Minutos", "streak": "Sequência",
            "this_week": "Esta Semana", "focus_sessions": "foco", "clear_history": "Limpar histórico",
            "tagline": "O ritmo do foco.", "next": "Próximo", "start_cta": "Vamos lá",
            "pomodoro_title": "Técnica Pomodoro",
            "pomodoro_desc": "25 min de foco profundo,\ndepois uma pausa curta.\nO ciclo mantém você produtivo.",
            "focus_label": "Foco", "long_break_label": "Pausa\nLonga",
            "themes_title": "Foque do Seu Jeito",
            "themes_desc": "Um tema diferente a cada sessão.\nAcompanhe tarefas, construa sequências.",
            "example_task1": "Preparar apresentação do projeto", "example_task2": "Concluir revisão de código",
            "ready_title": "Pronto?",
            "ready_desc": "Comece sua primeira sessão de foco.\nUm pouco mais longe a cada dia.",
            "notif_break_title": "Pausa acabou! 🍅", "notif_break_body": "Hora de focar.",
            "notif_focus_title": "Foco concluído! ☕", "notif_focus_body": "Você merece uma pausa curta.",
            "theme_candle": "Vela Derretendo", "theme_hourglass": "Ampulheta", "theme_origami": "Origami",
            "theme_tree": "Árvore Crescendo", "theme_lava": "Lâmpada de Lava", "theme_vinyl": "Vinil Girando",
            "theme_bomb": "Bomba-Relógio", "theme_blackhole": "Buraco Negro", "theme_gears": "Engrenagens Mecânicas",
            "theme_space": "Missão Espacial", "theme_battery": "Carga Mental", "theme_blocks": "Blocos Caindo",
            "theme_construction": "Construção Isométrica", "theme_icecube": "Gelo Derretendo", "theme_volcano": "Vulcão Despertando",
            "theme_jellyfish": "Mar Profundo", "theme_potion": "Poção Mágica", "theme_cyberpunk": "Cidade Neon",
            "theme_prism": "Refração de Luz", "theme_rubik": "Cubo Mental", "theme_zen": "Jardim Zen",
            "theme_maze": "Mini Labirinto", "theme_aurora": "Aurora Boreal", "theme_fireflies": "Vaga-lumes",
            "theme_dna": "Hélice DNA",
        ],
        "zh-CN": [
            "mode_focus": "专注", "mode_shortBreak": "短休息", "mode_longBreak": "长休息", "mode_custom": "自定义",
            "settings": "设置", "durations": "时长设置", "language": "语言", "close": "关闭",
            "unit_min": "分钟", "unit_days": "天",
            "tasks": "任务", "new_task": "新任务...",
            "no_tasks": "暂无任务，添加一个吧！", "completed": "已完成",
            "stats": "统计", "today": "今天", "minutes": "分钟", "streak": "连续",
            "this_week": "本周", "focus_sessions": "专注", "clear_history": "清除记录",
            "tagline": "专注的节奏。", "next": "下一步", "start_cta": "开始吧",
            "pomodoro_title": "番茄工作法",
            "pomodoro_desc": "25分钟深度专注，\n然后短暂休息。\n循环让你保持高效。",
            "focus_label": "专注", "long_break_label": "长\n休息",
            "themes_title": "以你的节奏专注",
            "themes_desc": "每次会话使用不同主题。\n追踪任务，积累连续天数。",
            "example_task1": "准备项目演示", "example_task2": "完成代码审查",
            "ready_title": "准备好了吗？",
            "ready_desc": "开始你的第一个专注会话。\n每天进步一点点。",
            "notif_break_title": "休息结束！🍅", "notif_break_body": "专注时间开始。",
            "notif_focus_title": "专注完成！☕", "notif_focus_body": "你赢得了一次短暂休息。",
            "theme_candle": "融化的蜡烛", "theme_hourglass": "沙漏", "theme_origami": "折纸",
            "theme_tree": "生长的树", "theme_lava": "岩浆灯", "theme_vinyl": "旋转黑胶碟",
            "theme_bomb": "定时炸弹", "theme_blackhole": "黑洞", "theme_gears": "机械齿轮",
            "theme_space": "太空任务", "theme_battery": "心灵充电", "theme_blocks": "坠落方块",
            "theme_construction": "等距建造", "theme_icecube": "融化的冰", "theme_volcano": "苏醒的火山",
            "theme_jellyfish": "深海", "theme_potion": "魔法药水", "theme_cyberpunk": "霓虹城市",
            "theme_prism": "光的折射", "theme_rubik": "思维魔方", "theme_zen": "禅花园",
            "theme_maze": "迷你迷宫", "theme_aurora": "极光", "theme_fireflies": "萤火虫",
            "theme_dna": "DNA螺旋",
        ],
    ]
    // swiftlint:enable line_length
}
