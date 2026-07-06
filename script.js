function generateMeme() {

    let topic = document.getElementById("topic").value.toLowerCase();
    let emoji = "😂";
    let caption = "";

    switch (topic) {

        case "love":
            emoji = "❤️🥰💕";
            caption = "Love is beautiful... until the 'Last Seen' appears!";
            break;

        case "breakup":
            emoji = "💔😭🥀";
            caption = "My heart is on airplane mode. ✈️💔";
            break;

        case "friend":
            emoji = "👬😂❤️";
            caption = "Best friends know all your secrets... and still stay!";
            break;

        case "exam":
            emoji = "📚😭☕";
            caption = "Studied 10 chapters. Exam asked Chapter 11.";
            break;

        case "college":
            emoji = "🎓😂";
            caption = "Attendance is low, confidence is high!";
            break;

        case "placement":
            emoji = "💼😅🤞";
            caption = "Interviewer: Tell me about yourself. Me: Loading...1%";
            break;

        case "java":
            emoji = "☕💻😂";
            caption = "Java has no bugs... only surprise features!";
            break;

        case "python":
            emoji = "🐍💻😎";
            caption = "Python makes coding look easy!";
            break;

        case "coding":
            emoji = "💻🐞🔥";
            caption = "Fixed one bug. Five more appeared.";
            break;

        case "github":
            emoji = "🐙💻⭐";
            caption = "Commit today, panic tomorrow!";
            break;

        case "bike":
            emoji = "🏍️💨😎";
            caption = "Petrol is expensive, but rides are priceless!";
            break;

        case "car":
            emoji = "🚗😎";
            caption = "My car shines more than my future!";
            break;

        case "money":
            emoji = "💰💸😂";
            caption = "Salary comes. Bills say 'Welcome back!'";
            break;

        case "food":
            emoji = "🍕🍔😋";
            caption = "Diet starts tomorrow... again!";
            break;

        case "pizza":
            emoji = "🍕❤️";
            caption = "Pizza understands me better than people.";
            break;

        case "coffee":
            emoji = "☕😌";
            caption = "Coffee first. Problems later.";
            break;

        case "sleep":
            emoji = "😴💤";
            caption = "Sleep is my favorite hobby.";
            break;

        case "gym":
            emoji = "💪🔥";
            caption = "Joined the gym. Still waiting for muscles!";
            break;

        case "cricket":
            emoji = "🏏🏆";
            caption = "One ball can change the whole match!";
            break;

        case "movie":
            emoji = "🎬🍿";
            caption = "Just one movie... ends at 3 AM.";
            break;

        case "music":
            emoji = "🎧🎵";
            caption = "Music understands what words cannot.";
            break;

        case "rain":
            emoji = "🌧️☔";
            caption = "Rain is romantic... until your Wi-Fi stops.";
            break;

        default:
            emoji = "😂🤣😎";
            caption = "Life itself is the biggest meme!";
    }

    document.getElementById("result").innerHTML =
        "<h2>" + emoji + "</h2>" +
        "<h3>" + caption + "</h3>";
}