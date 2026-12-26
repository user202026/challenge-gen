// js/notifications.js

export function initNotifications() {
  // Проверяем поддержку API
  if (!("Notification" in window)) {
    console.log("Этот браузер не поддерживает уведомления");
    return;
  }

  // Функция запроса разрешения (вызываем её при действии пользователя)
  window.requestNotificationPermission = async () => {
    if (Notification.permission === "granted") return true;
    
    if (Notification.permission !== "denied") {
      const permission = await Notification.requestPermission();
      return permission === "granted";
    }
    return false;
  };

  // Функция отправки уведомления о новом дейли
  window.sendDailyReminder = (gameName) => {
    if (Notification.permission === "granted") {
      new Notification("🎮 Новый Ежедневный Челлендж!", {
        body: `Сегодня играем в ${gameName}. Зайди и выполни!`,
        icon: "/icon-192.png", // Убедись, что иконка есть в корне
        tag: "daily-challenge" // Чтобы не спамить одинаковыми уведомлениями
      });
    }
  };

  // Проверка при загрузке: если сегодня еще не было дейли - можно напомнить
  const lastDailyCheck = localStorage.getItem('lastDailyCheck');
  const today = new Date().toDateString();

  if (lastDailyCheck !== today && Notification.permission === "granted") {
    // Откладываем уведомление на 5 секунд после загрузки, чтобы не пугать сразу
    setTimeout(() => {
      new Notification("⏰ Время челленджа!", {
        body: "Не забудь проверить сегодняшний ежедневный вызов!",
        icon: "/icon-192.png",
        tag: "daily-reminder"
      });
    }, 5000);
  }
  
  // Обновляем дату проверки
  localStorage.setItem('lastDailyCheck', today);
}