declare module 'lucide-react-native' {
    import { SvgProps } from 'react-native-svg';
    import { ComponentType } from 'react';

    export interface IconProps extends SvgProps {
        size?: number | string;
        absoluteStrokeWidth?: boolean;
        strokeWidth?: number;
    }

    export type Icon = ComponentType<IconProps>;

    // Previous icons
    export const Briefcase: Icon;
    export const FileText: Icon;
    export const ScrollText: Icon;
    export const UserCircle: Icon;
    export const RefreshCw: Icon;
    export const Phone: Icon;

    // New HDFC Style Icons
    export const Home: Icon;
    export const PieChart: Icon;
    export const Repeat: Icon;
    export const HelpCircle: Icon;
    export const Eye: Icon;
    export const MoreHorizontal: Icon;
    export const Search: Icon;
    export const CreditCard: Icon;
    export const TrendingUp: Icon;
    export const ArrowDownCircle: Icon;
    export const BarChart3: Icon;
    export const ShieldCheck: Icon;
    export const Bell: Icon;
    export const ChevronRight: Icon;
    export const Download: Icon;
    export const Lock: Icon;
    export const LogOut: Icon;
    export const Copy: Icon;
    export const User: Icon;
    export const X: Icon;
    export const EyeOff: Icon;
    export const Plus: Icon;
    export const ArrowUpRight: Icon;
    export const ArrowRight: Icon;
    export const Users: Icon;
    export const ArrowDownRight: Icon;
    export const BellRing: Icon;
    export const ArrowLeftRight: Icon;
    export const Menu: Icon;
    export const Wallet: Icon; // For Vault
    export const Clock: Icon;  // For Activity
    export const Headset: Icon; // For Connect
    export const Globe: Icon;
    export const Zap: Icon;
    export const ArrowDownLeft: Icon;
    export const Filter: Icon;
    export const Mail: Icon;
    export const MessageSquare: Icon;
    export const Calendar: Icon;
    // Add other icons as needed
}
