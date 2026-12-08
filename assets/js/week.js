// Fills in the "This week" strip: Sunday through Saturday, with today highlighted.
(function () {
  var list = document.getElementById("days");
  var range = document.getElementById("week-range");
  if (!list) return;

  var names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var sunday = new Date(today);
  sunday.setDate(today.getDate() - today.getDay());
  var saturday = new Date(sunday);
  saturday.setDate(sunday.getDate() + 6);

  var monthDay = { month: "short", day: "numeric" };
  range.textContent =
    sunday.toLocaleDateString("en-US", monthDay) + " to " +
    saturday.toLocaleDateString("en-US", monthDay) +
    ". Timesheets cover the week ending Saturday " +
    saturday.toLocaleDateString("en-US", monthDay) + ".";

  for (var i = 0; i < 7; i++) {
    var d = new Date(sunday);
    d.setDate(sunday.getDate() + i);
    var li = document.createElement("li");
    li.className = "day";
    var isToday = d.getTime() === today.getTime();
    if (isToday) { li.className += " today"; li.setAttribute("aria-current", "date"); }
    if (i === 6) li.className += " week-end";
    li.innerHTML = "<b>" + names[i] + "</b><span>" + d.getDate() + "</span>" +
      (isToday ? "<em>Today</em>" : (i === 6 ? "<em>Week ends</em>" : ""));
    list.appendChild(li);
  }
})();
