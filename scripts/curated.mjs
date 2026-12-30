/**
 * Hand-written half of the lucide → Solar mapping.
 *
 * The automatic pass in `map.mjs` only matches when the words line up, which
 * covers a third of what Solar can actually answer for: lucide says `Search`
 * where Solar says `Magnifer`, `ShoppingCart` where Solar says `Cart`, `Send`
 * where Solar draws a paper plane and calls it `Plain`. Everything below is a
 * judgement the words could not make.
 *
 * Two forms:
 *   'SolarName'      — draw this Solar glyph under the lucide name
 *   '@ExistingIcon'  — reuse an icon this package already hand-wrote
 *
 * Both sides are checked against the real catalogues at generation time, so a
 * typo here fails the build instead of shipping an icon that does not exist.
 *
 * A lucide name absent from this file and unmatched automatically is dropped on
 * purpose: Solar has no `Plane`, `Fingerprint`, `Puzzle`, `Diamond`, `Brush`,
 * `Barcode` or `Megaphone`, and inventing a near-enough substitute for those
 * would hand back an icon that means something else.
 */
export const CURATED = {
	// ── status ────────────────────────────────────────────────────────────
	AlertCircle: 'DangerCircle',
	AlertOctagon: 'DangerSquare',
	AlertTriangle: '@WarningIcon',
	Ban: '@BlockedIcon',
	BadgeCheck: '@VerifiedIcon',
	CheckCircle: '@SuccessIcon',
	CheckCircle2: '@SuccessIcon',
	CircleAlert: 'DangerCircle',
	CircleCheck: '@SuccessIcon',
	CircleCheckBig: 'CheckCircle',
	CircleHelp: '@HelpIcon',
	CircleSlash: 'SlashCircle',
	CircleX: '@ErrorIcon',
	CloudOff: '@OfflineIcon',
	HelpCircle: '@HelpIcon',
	LifeBuoy: '@RescueIcon',
	Loader: '@LoadingIcon',
	Loader2: '@LoadingIcon',
	LoaderCircle: '@LoadingIcon',
	OctagonAlert: 'DangerSquare',
	ShieldAlert: 'ShieldWarning',
	ShieldX: 'ShieldCross',
	TriangleAlert: '@WarningIcon',
	XCircle: '@ErrorIcon',

	// ── chrome & navigation ───────────────────────────────────────────────
	ArrowDownCircle: 'RoundArrowDown',
	ArrowLeftCircle: 'RoundArrowLeft',
	ArrowLeftRight: 'TransferHorizontal',
	ArrowRightCircle: 'RoundArrowRight',
	ArrowUpCircle: 'RoundArrowUp',
	ArrowUpDown: 'TransferVertical',
	ChevronDownCircle: 'RoundAltArrowDown',
	ChevronDownSquare: 'SquareAltArrowDown',
	ChevronLeftCircle: 'RoundAltArrowLeft',
	ChevronLeftSquare: 'SquareAltArrowLeft',
	ChevronRightCircle: 'RoundAltArrowRight',
	ChevronRightSquare: 'SquareAltArrowRight',
	ChevronUpCircle: 'RoundAltArrowUp',
	ChevronUpSquare: 'SquareAltArrowUp',
	ChevronsDown: 'DoubleAltArrowDown',
	ChevronsLeft: 'DoubleAltArrowLeft',
	ChevronsRight: 'DoubleAltArrowRight',
	ChevronsUp: 'DoubleAltArrowUp',
	CircleArrowDown: 'RoundArrowDown',
	CircleArrowLeft: 'RoundArrowLeft',
	CircleArrowOutUpRight: 'RoundArrowRightUp',
	CircleArrowRight: 'RoundArrowRight',
	CircleArrowUp: 'RoundArrowUp',
	CircleChevronDown: 'RoundAltArrowDown',
	CircleChevronLeft: 'RoundAltArrowLeft',
	CircleChevronRight: 'RoundAltArrowRight',
	CircleChevronUp: 'RoundAltArrowUp',
	Columns2: 'SidebarMinimalistic',
	Ellipsis: '@MoreIcon',
	Grid2x2: 'Widget',
	Grip: '@DragIcon',
	GripHorizontal: 'MenuDots',
	GripVertical: '@DragIcon',
	LayoutDashboard: '@DashboardIcon',
	LayoutGrid: 'Widget2',
	Menu: '@MenuIcon',
	MoreHorizontal: '@MoreIcon',
	MoveHorizontal: 'TransferHorizontal',
	MoveVertical: 'TransferVertical',
	PanelLeft: 'Sidebar',
	SquareChevronDown: 'SquareAltArrowDown',
	SquareChevronLeft: 'SquareAltArrowLeft',
	SquareChevronRight: 'SquareAltArrowRight',
	SquareChevronUp: 'SquareAltArrowUp',
	X: '@CloseIcon',

	// ── search & filtering ────────────────────────────────────────────────
	ListFilter: 'Filters',
	Search: '@SearchIcon',
	SlidersHorizontal: 'SliderHorizontal',
	SlidersVertical: 'SliderVertical',

	// ── history & repetition ──────────────────────────────────────────────
	Redo2: 'UndoRightRound',
	RefreshCcw: '@RefreshIcon',
	RefreshCw: '@RefreshIcon',
	Repeat1: 'RepeatOne',
	RotateCcw: 'Restart',
	RotateCw: 'RefreshCircle',
	Undo2: 'UndoLeftRound',

	// ── files ─────────────────────────────────────────────────────────────
	BookOpen: 'NotebookMinimalistic',
	FileArchive: 'ZipFile',
	FileCode: 'CodeFile',
	FileDown: 'FileDownload',
	FilePlus: 'DocumentAdd',
	FileUp: 'FileSend',
	FolderInput: 'MoveToFolder',
	FolderPlus: 'AddFolder',
	Paperclip: '@AttachmentIcon',
	Save: 'Diskette',

	// ── messaging ─────────────────────────────────────────────────────────
	AtSign: 'MentionCircle',
	BellRing: 'BellBing',
	Hash: 'Hashtag',
	Mail: '@EmailIcon',
	MailOpen: 'LetterOpened',
	MessageCircle: '@ChatIcon',
	MessageCircleMore: 'ChatRoundDots',
	MessageSquare: 'ChatSquare',
	MessagesSquare: 'ChatSquare2',
	PhoneCall: 'PhoneCalling',
	PhoneIncoming: 'IncomingCallRounded',
	PhoneMissed: 'CallDropped',
	PhoneOff: 'EndCall',
	PhoneOutgoing: 'OutgoingCallRounded',
	ReplyAll: 'MultipleForwardLeft',
	Rss: 'Feed',
	SendHorizontal: 'Plain2',
	Share2: '@ShareIcon',

	// ── media ─────────────────────────────────────────────────────────────
	Airplay: 'Screencast',
	AudioLines: 'Soundwave',
	Cast: 'Screencast2',
	Disc: 'Vinyl',
	Disc3: 'VinylRecord',
	FastForward: 'RewindForward',
	Film: 'Clapperboard',
	Images: 'GalleryWide',
	ListMusic: 'Playlist',
	Mic: '@MicrophoneIcon',
	Music: 'MusicNote',
	Music2: 'MusicNote2',
	Music3: 'MusicNote3',
	Music4: 'MusicNote4',
	PictureInPicture: 'Pip',
	PictureInPicture2: 'Pip2',
	Podcast: 'SoundwaveCircle',
	Rewind: 'RewindBack',
	SkipBack: 'SkipPrevious',
	SkipForward: 'SkipNext',
	Volume1: 'VolumeSmall',
	Volume2: 'VolumeLoud',
	VolumeX: 'Muted',

	// ── devices & infrastructure ──────────────────────────────────────────
	Battery: 'BatteryFull',
	BatteryLow: 'BatteryLow',
	BatteryMedium: 'BatteryHalf',
	HardDrive: 'SsdRound',
	MonitorSmartphone: 'Devices',
	PlugZap: 'Socket',
	Terminal: 'Programming',
	Usb: 'UsbCircle',
	Watch: 'WatchRound',
	Wifi: 'WiFiRouter',
	Zap: 'Bolt',

	// ── commerce ──────────────────────────────────────────────────────────
	BadgePercent: 'Sale',
	Banknote: '@CashIcon',
	CreditCard: '@PaymentIcon',
	DollarSign: 'Dollar',
	Percent: 'Sale',
	ShoppingBasket: 'CartLarge',
	ShoppingCart: '@CartIcon',
	Truck: 'Delivery',

	// ── people ────────────────────────────────────────────────────────────
	CircleUser: 'UserCircle',
	Contact: 'UserId',
	IdCard: '@IdentificationIcon',
	UserCheck: 'UserCheckRounded',
	UserCircle: 'UserCircle',
	UserMinus: 'UserMinusRounded',
	UserPlus: '@InviteIcon',
	UserRound: 'UserRounded',
	UserX: 'UserCrossRounded',
	UsersRound: '@UsersIcon',

	// ── places & travel ───────────────────────────────────────────────────
	Bike: 'Bicycling',
	Briefcase: 'Case',
	Building: 'Buildings',
	Building2: 'Buildings2',
	GraduationCap: 'SquareAcademicCap',
	Warehouse: 'Garage',
	Hotel: 'Bed',
	Locate: '@CurrentLocationIcon',
	LocateFixed: '@CurrentLocationIcon',
	Luggage: 'Suitcase',
	MapPinMinus: 'MapPointRemove',
	MapPinPlus: 'MapPointAdd',
	Navigation: 'StreetsNavigation',
	Signpost: 'Signpost2',
	Train: 'Tram',

	// ── time ──────────────────────────────────────────────────────────────
	AlarmClock: 'Alarm',
	CalendarCheck: '@BookingIcon',
	CalendarDays: 'CalendarDate',
	CalendarPlus: 'CalendarAdd',
	Hourglass: '@PendingIcon',

	// ── data & charts ─────────────────────────────────────────────────────
	Activity: 'Pulse',
	BarChart: '@ChartIcon',
	BarChart3: '@ChartIcon',
	ChartColumn: '@ChartIcon',
	ChartLine: 'Graph',
	ChartPie: 'PieChart',
	Gauge: '@SpeedIcon',
	LineChart: 'Graph',
	ListTodo: '@ChecklistIcon',
	PieChart: 'PieChart',
	Presentation: 'PresentationGraph',
	TrendingDown: '@TrendDownIcon',
	TrendingUp: '@TrendUpIcon',

	// ── text ──────────────────────────────────────────────────────────────
	Bold: 'TextBold',
	Italic: 'TextItalic',
	Strikethrough: 'TextCross',
	Type: 'Text',
	Underline: 'TextUnderline',

	// ── weather & nature ──────────────────────────────────────────────────
	Droplet: 'Waterdrop',
	Droplets: 'Waterdrops',
	Flame: 'Fire',
	Sparkles: 'Stars',
	Thermometer: '@TemperatureIcon',

	// ── reactions ─────────────────────────────────────────────────────────
	Award: 'MedalStar',
	HeartCrack: 'HeartBroken',
	ThumbsDown: 'Dislike',
	ThumbsUp: 'Like',

	// ── tools & editing ───────────────────────────────────────────────────
	CodeXml: 'Code2',
	Cog: '@SettingsIcon',
	Expand: '@FullScreenIcon',
	GitBranch: 'BranchingPathsUp',
	Home: '@HomeIcon',
	House: '@HomeIcon',
	Lightbulb: 'Lightbulb',
	Link2Off: 'LinkBroken',
	Maximize: '@FullScreenIcon',
	Minimize: '@ExitFullScreenIcon',
	Pencil: '@EditIcon',
	PencilLine: '@EditIcon',
	Pipette: 'Dropper',
	Settings2: 'SettingsMinimalistic',
	Shrink: '@ExitFullScreenIcon',
	Sliders: 'Tuning',
	SquarePen: '@EditIcon',
	Trash: '@DeleteIcon',
	Trash2: '@DeleteIcon',
	Unlink: 'LinkBroken',
	Wand: 'MagicStick',
	Wand2: 'MagicStick2',
	WandSparkles: 'MagicStick3',

	// ── security ──────────────────────────────────────────────────────────
	KeyRound: 'KeyMinimalistic',
	LogIn: '@LoginIcon',
	LogOut: '@LogoutIcon',
	ScanFace: 'FaceScanCircle',

	// ── food & hospitality ────────────────────────────────────────────────
	Coffee: 'CupHot',
	Soup: 'Ladle',
	Wine: 'Wineglass',
}
