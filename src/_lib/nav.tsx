import { Package } from 'lucide-react';

export const NAVLINK = {
    DASHBOARD: '/dashboard',
};

export const SIDEBAR_MENU = [
    {
        label: 'Finance',
        icon: Package,
        permission: '',
        children: [
            {
                label: 'Finance',
                url: '/finance/list',
                permission: '',
            },
        ],
    },
];
