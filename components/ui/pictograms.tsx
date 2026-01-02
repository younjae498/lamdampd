import React from 'react';
import { Eye, AudioLines, MessageSquare, Siren, Moon, Music, Sun, Users, Ghost, Clapperboard, BookOpen, Coins } from 'lucide-react';

interface PictogramProps {
    className?: string;
    size?: number;
}

export const BrainPictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M24 8C17.373 8 12 13.373 12 20C12 21.5 12.3 22.9 12.8 24.2L10 27L12 29L14.8 26.2C16.5 28.5 19 30.2 22 31V36H18V40H30V36H26V31C29 30.2 31.5 28.5 33.2 26.2L36 29L38 27L35.2 24.2C35.7 22.9 36 21.5 36 20C36 13.373 30.627 8 24 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="18" r="1.5" fill="currentColor" />
        <circle cx="28" cy="18" r="1.5" fill="currentColor" />
        <path d="M18 22C18 22 20 24 24 24C28 24 30 22 30 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

export const ChartPictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M8 40V12L18 8L28 16L40 12V40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M8 12L18 8L28 16L40 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="18" y1="8" x2="18" y2="40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="28" y1="16" x2="28" y2="40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

export const ShieldPictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M24 6L10 12V22C10 30 16 37 24 42C32 37 38 30 38 22V12L24 6Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M18 24L22 28L30 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const NetworkPictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="24" cy="24" r="4" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="36" cy="12" r="3" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="12" cy="36" r="3" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="36" cy="36" r="3" stroke="currentColor" strokeWidth="2" fill="none" />
        <line x1="14.5" y1="13.5" x2="21" y2="21" stroke="currentColor" strokeWidth="2" />
        <line x1="33.5" y1="13.5" x2="27" y2="21" stroke="currentColor" strokeWidth="2" />
        <line x1="14.5" y1="34.5" x2="21" y2="27" stroke="currentColor" strokeWidth="2" />
        <line x1="33.5" y1="34.5" x2="27" y2="27" stroke="currentColor" strokeWidth="2" />
    </svg>
);

export const TargetPictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="24" cy="24" r="4" fill="currentColor" />
        <path d="M24 4V8M24 40V44M4 24H8M40 24H44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

export const HeartbeatPictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M24 38C24 38 6 28 6 18C6 13 9 10 13 10C16 10 19 12 21 14C22 15 23 16 24 16C25 16 26 15 27 14C29 12 32 10 35 10C39 10 42 13 42 18C42 28 24 38 24 38Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M10 24H16L19 18L23 30L26 24H32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const LockPictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <rect x="10" y="22" width="28" height="18" rx="2" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <path d="M16 22V14C16 9.6 19.6 6 24 6C28.4 6 32 9.6 32 14V22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="24" cy="31" r="2.5" fill="currentColor" />
        <line x1="24" y1="33.5" x2="24" y2="37" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

export const HandshakePictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M8 20L14 14L20 20L28 12L34 18L40 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M14 14V28L20 34M34 18V32L28 38" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 34L24 30L28 34" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="14" cy="14" r="2" fill="currentColor" />
        <circle cx="34" cy="18" r="2" fill="currentColor" />
    </svg>
);

export const ScalePictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <line x1="24" y1="8" x2="24" y2="36" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="14" y1="40" x2="34" y2="40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M12 16L16 24H8L12 16Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="none" />
        <path d="M36 16L40 24H32L36 16Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="none" />
        <line x1="12" y1="16" x2="24" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="36" y1="16" x2="24" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

export const RocketPictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M24 6C24 6 32 8 36 16C40 24 40 32 40 32L32 28L28 36C28 36 26 30 24 28C22 30 20 36 20 36L16 28L8 32C8 32 8 24 12 16C16 8 24 6 24 6Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="28" cy="16" r="2.5" fill="currentColor" />
        <path d="M16 38L12 42M20 36L18 40M28 36L30 40M32 38L36 42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

export const DatabasePictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <ellipse cx="24" cy="12" rx="14" ry="6" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <path d="M10 12V36C10 39.3 16.3 42 24 42C31.7 42 38 39.3 38 36V12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M10 24C10 27.3 16.3 30 24 30C31.7 30 38 27.3 38 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
);

export const GlobePictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <path d="M24 8C24 8 16 14 16 24C16 34 24 40 24 40M24 8C24 8 32 14 32 24C32 34 24 40 24 40M24 8V40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M8 24H40M12 16H36M12 32H36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

export const EyePictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <Eye className={className} size={size} strokeWidth={2.5} />
);

export const SoundPictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <AudioLines className={className} size={size} strokeWidth={2.5} />
);

export const MessagePictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <MessageSquare className={className} size={size} strokeWidth={2.5} />
);

export const AlertPictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <Siren className={className} size={size} strokeWidth={2.5} />
);

export const MoonStarsPictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <Moon className={className} size={size} strokeWidth={2.5} />
);

export const MusicNotePictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <Music className={className} size={size} strokeWidth={2.5} />
);

export const SunRisePictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <Sun className={className} size={size} strokeWidth={2.5} />
);

export const UsersPictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <Users className={className} size={size} strokeWidth={2.5} />
);

export const GhostPictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <Ghost className={className} size={size} strokeWidth={2.5} />
);

export const ClapperboardPictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <Clapperboard className={className} size={size} strokeWidth={2.5} />
);

export const BookOpenPictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <BookOpen className={className} size={size} strokeWidth={2.5} />
);

export const CoinsPictogram: React.FC<PictogramProps> = ({ className = "", size = 48 }) => (
    <Coins className={className} size={size} strokeWidth={2.5} />
);
