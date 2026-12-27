window.APP_CONFIG = {
  APP_NAME: "Ratan Textiles Task Manager",
  APPS_SCRIPT_URL: "",
  SYNC_INTERVAL_MS: 60000,
  TABS: {
    ITEMS: "Item_Master",
    ORDERS: "Order_Master",
    SAM: "SAM_Master",
    DEPTS: "Dept_Master",
    TEAM: "Team_Master",
    LOGS: "Task_Logs",
    USERS: "Users_Settings"
  },
  DEFAULT_USERS: [
    { user: "admin", pin: "1234", role: "Admin", name: "Admin", allowedDepts: ["ALL"] },
    { user: "sup1", pin: "1111", role: "User", name: "Floor Supervisor", allowedDepts: ["1st Check", "Thread Cutting", "Initial Check", "Final Check"] }
  ]
};
