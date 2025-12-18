import { ReactNode } from "react";

export type AppLayoutProps = {
    children?: ReactNode;
};

// Default export component
declare const AppLayout: (props: AppLayoutProps) => JSX.Element;
export default AppLayout;

// SidebarItem props
export type SidebarItemProps = {
    label: string;
};

// CTAButton named export
export declare function CTAButton(props: { children: ReactNode }): JSX.Element;

// NavItem named export
export type NavItemProps = {
    icon: ReactNode;
    label: string;
};
export declare function NavItem(props: NavItemProps): JSX.Element;
