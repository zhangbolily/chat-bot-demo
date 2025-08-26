import { useState } from 'react';
import {
    Icon2fa,
    IconBellRinging,
    IconDatabaseImport,
    IconFingerprint,
    IconKey,
    IconLogout,
    IconReceipt2,
    IconSettings,
    IconSwitchHorizontal,
    IconMessage2Plus,
    IconSun,
    IconMoon,
} from '@tabler/icons-react';
import { ActionIcon, Code, Group, Divider, useMantineColorScheme } from '@mantine/core';
import { MantineLogo } from '@mantinex/mantine-logo';
import classes from './NavbarSimple.module.scss';

const data = [
    { link: '', label: 'Library', icon: IconReceipt2 },
    { link: '', label: 'Security', icon: IconFingerprint },
    { link: '', label: 'SSH Keys', icon: IconKey },
    { link: '', label: 'Databases', icon: IconDatabaseImport },
    { link: '', label: 'Authentication', icon: Icon2fa },
    { link: '', label: 'Other Settings', icon: IconSettings },
];

export function NavbarSimple() {
    const { colorScheme, toggleColorScheme } = useMantineColorScheme();
    const dark = colorScheme === 'dark';

    const [active, setActive] = useState('New Chat');
    const newChat = 'New Chat';

    const links = data.map((item) => (
        <a
            className={classes.link}
            data-active={item.label === active || undefined}
            href={item.link}
            key={item.label}
            onClick={(event) => {
                event.preventDefault();
                setActive(item.label);
            }}
        >
            <item.icon className={classes.linkIcon} stroke={1.5} />
            <span>{item.label}</span>
        </a>
    ));

    return (
        <nav className={classes.navbar}>
            <div className={classes.navbarMain}>
                <Group className={classes.header} justify="space-between">
                    <MantineLogo size={28} />
                    <Code fw={700}>v3.1.2</Code>
                    <ActionIcon
                        variant="outline"
                        color={dark ? 'yellow' : 'blue'}
                        onClick={() => toggleColorScheme()}
                        title="Theme"
                    >
                        {dark ? <IconSun size={18} /> : <IconMoon size={18} />}
                    </ActionIcon>
                </Group>
                <a
                    className={classes.link}
                    data-active={newChat === active || undefined}
                    href={''}
                    key={newChat}
                    onClick={(event) => {
                        event.preventDefault();
                        setActive(newChat);
                    }}
                >
                    <IconMessage2Plus className={classes.linkIcon} stroke={1.5} />
                    <span>{newChat}</span>
                </a>
                <Divider></Divider>
                {links}
            </div>
        </nav>
    );
}