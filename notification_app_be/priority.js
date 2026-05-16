function sortNotifications(notifications) {

  return notifications.sort((a, b) => {

    if (a.priority === b.priority) {
      return b.time - a.time;
    }

    return b.priority - a.priority;
  });
}

module.exports = sortNotifications;