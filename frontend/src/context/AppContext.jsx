import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { api } from "../services/api";

const AppContext = createContext(null);

function readStored(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

const defaultNotifications = [
  {
    id: "n-1",
    title: "Profile looks strong",
    text: "Add a resume to reach 90% profile strength.",
    time: "2m ago",
    kind: "success",
    read: false,
  },
  {
    id: "n-2",
    title: "Hiring is active",
    text: "38 new verified roles were added today.",
    time: "18m ago",
    kind: "fire",
    read: false,
  },
  {
    id: "n-3",
    title: "New role match",
    text: "A Frontend role matches your saved skills.",
    time: "1h ago",
    kind: "job",
    read: false,
  },
];

export function AppProvider({ children }) {
  const [jobs, setJobs] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [applications, setApplications] = useState([]);
  const [saved, setSaved] = useState(() => readStored("vericareer-saved", []));
  const [user, setUser] = useState(() => readStored("vericareer-user", null));
  const [theme, setTheme] = useState(() =>
    readStored("vericareer-theme", "light")
  );
  const [notifications, setNotifications] = useState(() =>
    readStored("vericareer-notifications", defaultNotifications)
  );
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [toast, setToast] = useState(null);

  const refresh = async () => {
    setLoading(true);
    try {
      const [jobsData, companiesData, applicationsData] = await Promise.all([
        api.jobs.list(),
        api.companies.list(),
        api.applications.list(),
      ]);
      setJobs(jobsData);
      setCompanies(companiesData);
      setApplications(applicationsData);
      setApiError("");
    } catch (error) {
      setApiError(error.message || "Unable to connect to the VeriCareer API.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);
  useEffect(() => {
    localStorage.setItem("vericareer-saved", JSON.stringify(saved));
  }, [saved]);
  useEffect(() => {
    localStorage.setItem(
      "vericareer-notifications",
      JSON.stringify(notifications)
    );
  }, [notifications]);
  useEffect(() => {
    localStorage.setItem("vericareer-theme", JSON.stringify(theme));
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    if (user) localStorage.setItem("vericareer-user", JSON.stringify(user));
    else localStorage.removeItem("vericareer-user");
  }, [user]);

  const notify = (message, type = "success") => {
    if (!message) {
      setToast(null);
      return;
    }
    setToast({ id: Date.now(), message, type });
  };

  const pushNotification = (notification) => {
    setNotifications((current) =>
      [
        {
          id: `n-${Date.now()}`,
          time: "just now",
          read: false,
          kind: "success",
          ...notification,
        },
        ...current,
      ].slice(0, 12)
    );
  };

  const markNotificationRead = (id) => {
    setNotifications((current) =>
      current.map((item) => (item.id === id ? { ...item, read: true } : item))
    );
  };

  const markAllNotificationsRead = () =>
    setNotifications((current) =>
      current.map((item) => ({ ...item, read: true }))
    );

  const toggleSaved = (id) => {
    const already = saved.includes(id);
    setSaved((current) =>
      already ? current.filter((item) => item !== id) : [...current, id]
    );
    const message = already
      ? "Removed from your shortlist."
      : "Job saved to your shortlist.";
    notify(message, already ? "neutral" : "success");
    if (!already)
      pushNotification({
        title: "Job saved",
        text: "Your shortlist was updated.",
        kind: "success",
      });
  };

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
    notify(
      `Switched to ${theme === "dark" ? "light" : "dark"} mode.`,
      "neutral"
    );
  };

  const unreadNotifications = notifications.filter((item) => !item.read).length;

  const value = useMemo(
    () => ({
      jobs,
      companies,
      applications,
      saved,
      user,
      loading,
      apiError,
      toast,
      theme,
      notifications,
      unreadNotifications,
      setUser,
      setTheme,
      toggleTheme,
      toggleSaved,
      notify,
      pushNotification,
      markNotificationRead,
      markAllNotificationsRead,
      refresh,
    }),
    [
      jobs,
      companies,
      applications,
      saved,
      user,
      loading,
      apiError,
      toast,
      theme,
      notifications,
      unreadNotifications,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
