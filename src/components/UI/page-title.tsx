'use client';

import { siteConfig } from "@/config/site.config";
import { usePathname } from "next/navigation";

const PageTitle = () => {
    const pathname = usePathname();
    const currentRoute = siteConfig.navigationItems.find( item => item.href === pathname );

    const title = currentRoute ? currentRoute.label : "Page Not Found";

    return (
        <h2 className="text-3xl font-bold mb-4">{title}</h2>
    );
}


export default PageTitle;