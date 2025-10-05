export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!('Notification' in window)) {
    console.log('This browser does not support notifications');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  return false;
};

export const scheduleNotification = (title: string, body: string, scheduledDate: Date) => {
  const now = new Date();
  const delay = scheduledDate.getTime() - now.getTime();

  if (delay > 0) {
    setTimeout(() => {
      if (Notification.permission === 'granted') {
        new Notification(title, {
          body,
          icon: '/icon-192x192.png',
          badge: '/icon-192x192.png'
        });
      }
    }, delay);
  }
};

export const checkAndNotifyTodayTasks = (tasks: any[]) => {
  const today = new Date().toISOString().split('T')[0];
  
  tasks.forEach(task => {
    task.subTasks?.forEach((subTask: any) => {
      if (!subTask.completed && subTask.scheduledDate === today) {
        scheduleNotification(
          '오늘의 할일',
          `${task.title}: ${subTask.title}`,
          new Date()
        );
      }
    });
  });
};