import { ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  makeStyles,
  shorthands,
  tokens,
  Button,
} from '@fluentui/react-components';
import {
  Home24Regular,
  DocumentAdd24Regular,
  FolderList24Regular,
  DataBarVertical24Regular,
  Settings24Regular,
} from '@fluentui/react-icons';

const useStyles = makeStyles({
  layout: {
    display: 'flex',
    height: '100vh',
    width: '100%',
    backgroundColor: tokens.colorNeutralBackground1,
  },
  sidebar: {
    width: '240px',
    backgroundColor: tokens.colorNeutralBackground2,
    ...shorthands.borderRight('1px', 'solid', tokens.colorNeutralStroke1),
    display: 'flex',
    flexDirection: 'column',
    ...shorthands.padding('16px'),
  },
  logo: {
    fontSize: '20px',
    fontWeight: 'bold',
    ...shorthands.margin('0', '0', '32px', '0'),
    color: tokens.colorBrandForeground1,
    textAlign: 'center',
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    ...shorthands.gap('8px'),
    flex: 1,
  },
  navButton: {
    justifyContent: 'flex-start',
    ...shorthands.padding('12px', '16px'),
  },
  content: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
  },
  header: {
    height: '64px',
    backgroundColor: tokens.colorNeutralBackground1,
    ...shorthands.borderBottom('1px', 'solid', tokens.colorNeutralStroke1),
    display: 'flex',
    alignItems: 'center',
    ...shorthands.padding('0', '24px'),
    fontSize: '18px',
    fontWeight: '600',
  },
  main: {
    flex: 1,
    ...shorthands.padding('24px'),
    overflowY: 'auto',
  },
});

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const styles = useStyles();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: <Home24Regular /> },
    { path: '/new-case', label: 'New Case', icon: <DocumentAdd24Regular /> },
    { path: '/cases', label: 'All Cases', icon: <FolderList24Regular /> },
    { path: '/analytics', label: 'Analytics', icon: <DataBarVertical24Regular /> },
    { path: '/settings', label: 'Settings', icon: <Settings24Regular /> },
  ];

  const getPageTitle = () => {
    const currentPage = navItems.find((item) => item.path === location.pathname);
    return currentPage?.label || 'AI Legal Case Predictor';
  };

  return (
    <div className={styles.layout}>
      <div className={styles.sidebar}>
        <div className={styles.logo}>AI Legal Predictor</div>
        <nav className={styles.nav}>
          {navItems.map((item) => (
            <Button
              key={item.path}
              appearance={location.pathname === item.path ? 'primary' : 'subtle'}
              icon={item.icon}
              className={styles.navButton}
              onClick={() => navigate(item.path)}
            >
              {item.label}
            </Button>
          ))}
        </nav>
      </div>
      <div className={styles.content}>
        <header className={styles.header}>{getPageTitle()}</header>
        <main className={styles.main}>{children}</main>
      </div>
    </div>
  );
}
