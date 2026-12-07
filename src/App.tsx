import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes } from 'react-router-dom';
import { stations } from './stations';

type Station = (typeof stations)[number];
type Filter = 'all' | 'station' | 'tilawa' | 'fav';
type Theme = 'dark' | 'light';

const FAV_KEY = 'quran-radio-favourites';
const THEME_KEY = 'quran-radio-theme';

const WAVE = [10, 16, 22, 13, 28, 19, 11, 24, 32, 17, 9, 21, 27, 14, 30, 18, 12, 25, 33, 16, 10, 22, 29, 15, 20, 26, 11, 23, 31, 18, 13, 27, 21, 15, 29, 19];

function readStore(key: string): string | null {
    try {
        return window.localStorage.getItem(key);
    } catch {
        return null;
    }
}

function writeStore(key: string, value: string) {
    try {
        window.localStorage.setItem(key, value);
    } catch {
        /* the viewer may block storage; choices then last for this visit */
    }
}

const Play = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M8.2 5.1c0-.9 1-1.4 1.7-.9l9.2 6c.7.5.7 1.5 0 1.9l-9.2 6c-.7.5-1.7 0-1.7-.9z" />
    </svg>
);
const Pause = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <rect x="7" y="5" width="3.6" height="14" rx="1.6" />
        <rect x="13.4" y="5" width="3.6" height="14" rx="1.6" />
    </svg>
);
const Next = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.4 6.2c0-.8.9-1.3 1.6-.8l6.6 4.9c.6.4.6 1.3 0 1.7l-6.6 4.9c-.7.5-1.6 0-1.6-.8z" />
        <rect x="16.6" y="5.4" width="2.2" height="13.2" rx="1.1" />
    </svg>
);
const Prev = () => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.6 6.2c0-.8-.9-1.3-1.6-.8L9.4 10.3c-.6.4-.6 1.3 0 1.7l6.6 4.9c.7.5 1.6 0 1.6-.8z" />
        <rect x="5.2" y="5.4" width="2.2" height="13.2" rx="1.1" />
    </svg>
);
const Heart = ({ filled }: { filled: boolean }) => (
    <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20s-7.4-4.6-7.4-9.4A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.4 3c0 4.8-7.4 9.4-7.4 9.4z" />
    </svg>
);
const Moon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.4 8.4 0 1 0 10.6 10.6z" />
    </svg>
);
const Sun = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6" />
    </svg>
);
const Timer = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="13.4" r="7.2" />
        <path d="M12 10v3.6l2.4 1.6M9.2 3.4h5.6" />
    </svg>
);
const Wave = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
        <path d="M3 12h2M7 8v8M11 5v14M15 8v8M19 11v2" />
    </svg>
);
const GridIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
        <rect x="4" y="4" width="7" height="7" rx="2" />
        <rect x="13" y="4" width="7" height="7" rx="2" />
        <rect x="4" y="13" width="7" height="7" rx="2" />
        <rect x="13" y="13" width="7" height="7" rx="2" />
    </svg>
);
const ListIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
        <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
);

function useStored<T>(key: string, fallback: T, parse: (raw: string) => T): [T, (v: T) => void] {
    const [value, setValue] = useState<T>(() => {
        const raw = readStore(key);
        if (raw == null) return fallback;
        try {
            return parse(raw);
        } catch {
            return fallback;
        }
    });
    const set = useCallback(
        (next: T) => {
            setValue(next);
            try {
                writeStore(key, JSON.stringify(next));
            } catch {
                /* ignore */
            }
        },
        [key]
    );
    return [value, set];
}

async function artworkDataUrl(src: string): Promise<string | null> {
    try {
        const res = await fetch(new URL(src, window.location.href).href);
        if (!res.ok) return null;
        const blob = await res.blob();
        return await new Promise<string | null>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : null);
            reader.onerror = () => resolve(null);
            reader.readAsDataURL(blob);
        });
    } catch {
        return null;
    }
}

export function App() {
    const [theme, setTheme] = useStored<Theme>(THEME_KEY, 'dark', (raw) => (JSON.parse(raw) === 'light' ? 'light' : 'dark'));
    const [favs, setFavs] = useStored<string[]>(FAV_KEY, [], (raw) => {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    });

    const [index, setIndex] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [filter, setFilter] = useState<Filter>('all');
    const [country, setCountry] = useState<string | null>(null);
    const [countryView, setCountryView] = useStored<'grid' | 'list'>('quran-radio-countries-view', 'grid', (raw) =>
        JSON.parse(raw) === 'list' ? 'list' : 'grid'
    );
    const [sleepMinutes, setSleepMinutes] = useState<number | null>(null);
    const [sleepLeft, setSleepLeft] = useState<number | null>(null);

    const audioRef = useRef<HTMLAudioElement | null>(null);
    const current = stations[index];

    const visible = useMemo(() => {
        return stations.filter((s) => {
            if (country && s.country !== country) return false;
            if (filter === 'station') return s.kind === 'station';
            if (filter === 'tilawa') return s.kind === 'tilawa';
            if (filter === 'fav') return favs.includes(s.key);
            return true;
        });
    }, [country, filter, favs]);

    const applySession = useCallback(async (station: Station) => {
        const session: any = (navigator as any).mediaSession;
        const MediaMetadataCtor: any = (window as any).MediaMetadata;
        if (!session || typeof MediaMetadataCtor !== 'function') return;
        try {
            const artwork = await artworkDataUrl(station.art);
            session.metadata = new MediaMetadataCtor({
                title: station.name,
                artist: station.country ? `${station.country} · ${station.place}` : 'تلاوة',
                album: 'إذاعة القرآن الكريم',
                artwork: artwork ? [{ src: artwork, sizes: '512x512', type: 'image/png' }] : [],
            });
        } catch {
            /* metadata is a nicety; playback continues without it */
        }
    }, []);

    const play = useCallback(
        (nextIndex: number) => {
            const station = stations[nextIndex];
            const audio = audioRef.current;
            if (!audio) return;
            setIndex(nextIndex);
            setError(null);
            setLoading(true);
            audio.src = station.url;
            const attempt = audio.play();
            if (attempt && typeof attempt.catch === 'function') {
                attempt.catch(() => {
                    setLoading(false);
                    setPlaying(false);
                    setError('تعذّر تشغيل هذه المحطة. جرّب محطة أخرى أو أعد المحاولة.');
                });
            }
            void applySession(station);
        },
        [applySession]
    );

    const toggle = useCallback(() => {
        const audio = audioRef.current;
        if (!audio) return;
        if (!audio.src) {
            play(index);
            return;
        }
        if (audio.paused) {
            setError(null);
            setLoading(true);
            void audio.play().catch(() => {
                setLoading(false);
                setError('تعذّر تشغيل هذه المحطة. جرّب محطة أخرى أو أعد المحاولة.');
            });
        } else {
            audio.pause();
        }
    }, [index, play]);

    const step = useCallback(
        (delta: number) => {
            const pool = visible.length ? visible : stations;
            const at = pool.findIndex((s) => s.key === stations[index].key);
            const nextStation = pool[(at + delta + pool.length) % pool.length];
            const nextIndex = stations.findIndex((s) => s.key === nextStation.key);
            play(nextIndex >= 0 ? nextIndex : 0);
        },
        [index, play, visible]
    );

    const toggleFav = useCallback(
        (key: string) => {
            setFavs(favs.includes(key) ? favs.filter((k) => k !== key) : [...favs, key]);
        },
        [favs, setFavs]
    );

    // Lock screen / media keys: the handler set is registered once and reads the latest actions.
    const actions = useRef({ play, toggle, step, index });
    actions.current = { play, toggle, step, index };

    useEffect(() => {
        const session: any = (navigator as any).mediaSession;
        if (!session) return;
        const safe = (name: string, handler: (() => void) | null) => {
            try {
                session.setActionHandler(name, handler);
            } catch {
                /* this browser does not support that action */
            }
        };
        safe('play', () => actions.current.toggle());
        safe('pause', () => actions.current.toggle());
        safe('previoustrack', () => actions.current.step(-1));
        safe('nexttrack', () => actions.current.step(1));
        safe('stop', () => {
            const audio = audioRef.current;
            if (audio) audio.pause();
        });
        return () => {
            safe('play', null);
            safe('pause', null);
            safe('previoustrack', null);
            safe('nexttrack', null);
            safe('stop', null);
        };
    }, []);

    useEffect(() => {
        const session: any = (navigator as any).mediaSession;
        if (!session) return;
        try {
            session.playbackState = playing ? 'playing' : 'paused';
        } catch {
            /* ignore */
        }
    }, [playing]);

    // Sleep timer
    useEffect(() => {
        if (sleepMinutes == null) {
            setSleepLeft(null);
            return;
        }
        setSleepLeft(sleepMinutes * 60);
        const id = window.setInterval(() => {
            setSleepLeft((left) => {
                if (left == null) return null;
                if (left <= 1) {
                    window.clearInterval(id);
                    const audio = audioRef.current;
                    if (audio) audio.pause();
                    setSleepMinutes(null);
                    return null;
                }
                return left - 1;
            });
        }, 1000);
        return () => window.clearInterval(id);
    }, [sleepMinutes]);

    const countryRows = useMemo(() => {
        const map = new Map<string, Station[]>();
        stations
            .filter((s) => s.kind === 'station' && s.country)
            .forEach((s) => {
                const list = map.get(s.country) ?? [];
                list.push(s);
                map.set(s.country, list);
            });
        return Array.from(map.entries()).sort((a, b) => {
            if (a[0] === 'مصر' || b[0] === 'مصر') return a[0] === 'مصر' ? -1 : 1;
            return b[1].length - a[1].length || a[0].localeCompare(b[0], 'ar');
        });
    }, []);

    const fmtSleep = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    const isCurrent = (s: Station) => s.key === current.key;

    const StationGrid = (
        <>
            <div className="qr-chips" role="tablist" aria-label="تصفية المحطات">
                {([
                    ['all', 'الكل'],
                    ['station', 'إذاعات'],
                    ['tilawa', 'تلاوات'],
                    ['fav', 'المفضلة'],
                ] as [Filter, string][]).map(([value, label]) => (
                    <button
                        key={value}
                        type="button"
                        role="tab"
                        aria-selected={filter === value}
                        className={filter === value ? 'qr-chip is-on' : 'qr-chip'}
                        onClick={() => setFilter(value)}
                    >
                        {label}
                        {value === 'fav' && favs.length > 0 ? ` (${favs.length})` : ''}
                    </button>
                ))}
                {country ? (
                    <button type="button" className="qr-chip is-on" onClick={() => setCountry(null)}>
                        {country} ✕
                    </button>
                ) : null}
            </div>

            {visible.length === 0 ? (
                <p className="qr-empty">
                    {filter === 'fav' ? 'لا محطات في المفضلة بعد. اضغط القلب على أي محطة لتضيفها.' : 'لا محطات بهذا الاختيار.'}
                </p>
            ) : (
                <div className="qr-grid">
                    {visible.map((s) => {
                        const at = stations.findIndex((x) => x.key === s.key);
                        const on = isCurrent(s) && playing;
                        return (
                            <div key={s.key} className={isCurrent(s) ? 'qr-tile is-current' : 'qr-tile'}>
                                <button
                                    type="button"
                                    className="qr-tile-main"
                                    onClick={() => {
                                        if (isCurrent(s)) toggle();
                                        else play(at);
                                    }}
                                    aria-label={`${on ? 'إيقاف' : 'تشغيل'} ${s.name} ${s.place}`}
                                >
                                    <img src={s.art} alt="" loading="lazy" />
                                    <span className="qr-tile-veil">
                                        <span className="qr-tile-name">{s.name}</span>
                                        <span className="qr-tile-place">{s.country ? `${s.country} · ${s.place}` : s.place}</span>
                                    </span>
                                    <span className="qr-tile-play">{on ? <Pause /> : <Play />}</span>
                                </button>
                                <button
                                    type="button"
                                    className={favs.includes(s.key) ? 'qr-tile-fav is-on' : 'qr-tile-fav'}
                                    aria-label={favs.includes(s.key) ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
                                    aria-pressed={favs.includes(s.key)}
                                    onClick={() => toggleFav(s.key)}
                                >
                                    <Heart filled={favs.includes(s.key)} />
                                </button>
                            </div>
                        );
                    })}
                </div>
            )}
        </>
    );

    const Player = (
        <div className="qr-player">
            <div className="qr-art">
                <img src={current.art} alt="" />
            </div>
            <div className="qr-live">
                <span className="qr-dot" /> {playing ? 'يُبث الآن' : 'جاهز للتشغيل'}
            </div>
            <h2 className="qr-title">{current.name}</h2>
            <p className="qr-sub">{current.country ? `${current.country} · ${current.place}` : current.place}</p>

            <div className={playing ? 'qr-wave is-live' : 'qr-wave'} aria-hidden="true">
                {WAVE.map((h, i) => (
                    <i key={i} style={{ height: `${h}px`, animationDelay: `${(i % 9) * 90}ms` }} />
                ))}
            </div>

            {error ? <p className="qr-error">{error}</p> : null}

            <div className="qr-controls">
                <button type="button" className="qr-round" onClick={() => step(-1)} aria-label="المحطة السابقة">
                    <Prev />
                </button>
                <button type="button" className="qr-round is-primary" onClick={toggle} aria-label={playing ? 'إيقاف مؤقت' : 'تشغيل'}>
                    {loading && !playing ? <span className="qr-spin" /> : playing ? <Pause /> : <Play />}
                </button>
                <button type="button" className="qr-round" onClick={() => step(1)} aria-label="المحطة التالية">
                    <Next />
                </button>
            </div>

            <div className="qr-actions">
                <button
                    type="button"
                    className={favs.includes(current.key) ? 'qr-action is-on' : 'qr-action'}
                    onClick={() => toggleFav(current.key)}
                    aria-pressed={favs.includes(current.key)}
                >
                    <Heart filled={favs.includes(current.key)} /> {favs.includes(current.key) ? 'في المفضلة' : 'المفضلة'}
                </button>
                <div className="qr-action qr-sleep">
                    <Timer /> مؤقت النوم
                    <div className="qr-sleep-opts">
                        {[15, 30, 60].map((m) => (
                            <button
                                key={m}
                                type="button"
                                className={sleepMinutes === m ? 'qr-mini is-on' : 'qr-mini'}
                                onClick={() => setSleepMinutes(sleepMinutes === m ? null : m)}
                            >
                                {m} د
                            </button>
                        ))}
                    </div>
                </div>
            </div>
            {sleepLeft != null ? <p className="qr-sleep-note">سيتوقف البث بعد {fmtSleep(sleepLeft)}</p> : null}

            <div className="qr-meta">
                <span>بث مباشر</span>
                <span>{current.kind === 'station' ? 'إذاعة' : 'تلاوة'}</span>
            </div>
        </div>
    );

    const Countries = (
        <div className="qr-countries">
            <div className="qr-countries-head">
                <p className="qr-note">
                    {countryRows.length} دولة عربية و{stations.filter((s) => s.kind === 'station').length} إذاعة قرآنية، إضافة إلى{' '}
                    {stations.filter((s) => s.kind === 'tilawa').length} قناة تلاوات.
                </p>
                <button
                    type="button"
                    className="qr-view-toggle"
                    aria-pressed={countryView === 'list'}
                    aria-label={countryView === 'list' ? 'عرض الدول كشبكة' : 'عرض الدول كقائمة'}
                    onClick={() => setCountryView(countryView === 'list' ? 'grid' : 'list')}
                >
                    {countryView === 'list' ? <GridIcon /> : <ListIcon />}
                    <span>{countryView === 'list' ? 'شبكة' : 'قائمة'}</span>
                </button>
            </div>
            <div className={countryView === 'list' ? 'qr-country-grid is-list' : 'qr-country-grid'}>
                {countryRows.map(([name, list]) => (
                    <Link
                        key={name}
                        to="/"
                        className="qr-country"
                        onClick={() => {
                            setCountry(name);
                            setFilter('all');
                        }}
                    >
                        <span className="qr-country-name">{name}</span>
                        <span className="qr-country-count">{list.length} محطة</span>
                        <span className="qr-country-list">{list.map((s) => s.place).join(' · ')}</span>
                    </Link>
                ))}
            </div>
        </div>
    );

    return (
        <div className="qr-app" data-theme={theme} dir="rtl">
            <div className="qr-bg" aria-hidden="true">
                <span className="qr-blob b1" />
                <span className="qr-blob b2" />
                <span className="qr-blob b3" />
                <span className="qr-blob b4" />
            </div>

            <header className="qr-head">
                <div className="qr-brand">
                    <span className="qr-mark">
                        <Wave />
                    </span>
                    <span>
                        <span className="qr-appname">إذاعة القرآن الكريم</span>
                        <span className="qr-tag">بث مباشر من العالم العربي</span>
                    </span>
                </div>
                <button
                    type="button"
                    className="qr-icon"
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    aria-label={theme === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}
                >
                    {theme === 'dark' ? <Sun /> : <Moon />}
                </button>
            </header>

            <nav className="qr-nav" aria-label="أقسام التطبيق">
                <NavLink to="/" end>
                    المحطات
                </NavLink>
                <NavLink to="/player">المشغل</NavLink>
                <NavLink to="/countries">الدول</NavLink>
            </nav>

            <div className="qr-now">
                <button type="button" className="qr-now-main" onClick={toggle} aria-label={playing ? 'إيقاف مؤقت' : 'تشغيل'}>
                    <img src={current.art} alt="" />
                    <span>
                        <span className="qr-now-name">{current.name}</span>
                        <span className="qr-now-place">{current.country ? `${current.country} · ${current.place}` : current.place}</span>
                    </span>
                    <span className="qr-now-icon">{playing ? <Pause /> : <Play />}</span>
                </button>
                <Link to="/player" className="qr-now-open">
                    المشغل
                </Link>
            </div>

            <main className="qr-main">
                <Routes>
                    <Route path="/" element={StationGrid} />
                    <Route path="/player" element={Player} />
                    <Route path="/countries" element={Countries} />
                </Routes>
            </main>

            <p className="qr-foot">
                البث من خوادم المحطات نفسها عبر الإنترنت. قد تتوقف بعض المحطات أو يتغيّر عنوانها دون إشعار.
            </p>

            <audio
                ref={audioRef}
                preload="none"
                onPlay={() => {
                    setPlaying(true);
                    setLoading(false);
                }}
                onPause={() => setPlaying(false)}
                onWaiting={() => setLoading(true)}
                onPlaying={() => {
                    setLoading(false);
                    setPlaying(true);
                }}
                onError={() => {
                    setLoading(false);
                    setPlaying(false);
                    setError('تعذّر تشغيل هذه المحطة. جرّب محطة أخرى أو أعد المحاولة.');
                }}
            />
        </div>
    );
}
