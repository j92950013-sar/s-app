declare module 'lucide-react-native' {
    import { SvgProps } from 'react-native-svg';
    import { ComponentType } from 'react';

    export interface IconProps extends SvgProps {
        size?: number | string;
        absoluteStrokeWidth?: boolean;
    }

    export type Icon = ComponentType<IconProps>;

    export const LayoutDashboard: Icon;
    export const FileCheck2: Icon;
    export const Network: Icon;
    export const IndianRupee: Icon;
    export const Wallet: Icon;
    export const UserCircle: Icon;
    export const TrendingUp: Icon;
    export const Briefcase: Icon;
    export const FileText: Icon;
    export const Eye: Icon;
    export const Search: Icon;
    export const MoreHorizontal: Icon;
    export const CreditCard: Icon;
    export const ArrowRightLeft: Icon;
    export const PieChart: Icon;
    export const Smartphone: Icon;
    export const QrCode: Icon;
    export const Zap: Icon;
    export const Home: Icon;
    export const HelpCircle: Icon;
    export const Repeat: Icon;
    // Add other icons as needed
}
