import BottomTab from '@/navigation/BottomTab';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Layout.module.css';
interface Props {
  children: ReactNode;
  className?: string;
}

function Layout({ children, className }: Props) {
  const navigation = useNavigate();

  return (
    <>
      <div className={[styles.container, className].join(' ')}>
        <main className="relative flex h-full flex-col">{children}</main>
      </div>
      <BottomTab navigateTo={(value) => navigation(value)} />
    </>
  );
}

export default Layout;
