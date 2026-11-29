import type { ReactNode } from 'react';

interface PageContentProps {
    children: ReactNode;
    className?: string;
}

const belowNavbar = "pt-[calc(var(--navbar-top)+var(--navbar-height)+2rem)]";

function PageContent({ children, className = "" }: PageContentProps) {
    return (
        <div className={`relative h-full w-full px-10 ${belowNavbar} ${className}`}>
            {children}
        </div>
    );
}

export default PageContent;
