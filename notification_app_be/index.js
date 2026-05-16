const sortNotifications = require("./priority");

const notifications = [
  {
    title: "Placement Drive",
    priority: 3,
    time: 10
  },

  {
    title: "Exam Result",
    priority: 2,
    time: 8
  },

  {
    title: "College Event",
    priority: 1,
    time: 12
  },

  {
    title: "Internship Update",
    priority: 3,
    time: 15
  }
];

const sortedData =
  sortNotifications(notifications);

console.log(sortedData);