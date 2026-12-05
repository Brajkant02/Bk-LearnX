const launchDate = new Date("2027-01-01T00:00:00Z").getTime();
const timer = setInterval(function () {
    const now = new Date().getTime();
    const distance = launchDate - now;
    if (distance < 0) {
        clearInterval(timer);
        document.querySelector(".countdown").innerHTML = "We are live now!";
        document.getElementById("countdown").innerHTML = "Welcome to Bk LearnX 2.0!";
        return;
    }
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    document.getElementById("days").innerHTML = days.toString().padStart(2, '0');
    document.getElementById("hours").innerHTML = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerHTML = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerHTML = seconds.toString().padStart(2, '0');
},
    1000);
