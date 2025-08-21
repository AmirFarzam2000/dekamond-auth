'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./Dashboard.module.scss";
import Spinner from "@/app/components/ui/Spinner";
import { useAuth } from "@/hooks/useAuth";

const DashboardPage = () => {
  const router = useRouter();
  const { user, loaded, clear } = useAuth();

  useEffect(() => {
    if (loaded && !user) {
      router.push("/auth");
    }
  }, [loaded, user, router]);

  if (!user) return (
    <div className={styles.dashboard}>
      <Spinner label="Loading" />
    </div>
  );

  const handleLogout = () => {
    clear();
    router.push("/auth");
  };

  return (
    <div className={styles.dashboard}>
      <h1>Welcome to the Dashboard</h1>
      <p>Hello, {user.firstName} {user.lastName}!</p>
      <p>Your email: {user.email}</p>
      <button onClick={handleLogout}>Log Out</button>
    </div>
  );
};

export default DashboardPage;
