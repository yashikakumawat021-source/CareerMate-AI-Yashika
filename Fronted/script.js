async function sendMessage() {

    const question = document.getElementById("question").value;
    const answer = document.getElementById("answer");

    if (question.trim() === "") {
        answer.innerHTML = "Please enter a question.";
        return;
    }

    answer.innerHTML = "🤖 Thinking...";

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/ask?question=" +
            encodeURIComponent(question)
        );

        const data = await response.json();

        // Show backend errors
        if (data.error) {
            answer.innerHTML = "❌ " + data.error;
            return;
        }

        answer.innerHTML = "";

        let text = data.answer;

        let i = 0;

        let interval = setInterval(() => {

            answer.innerHTML += text.charAt(i);

            i++;

            if (i >= text.length) {
                clearInterval(interval);
            }

        }, 15);

    }
    catch (error) {

        answer.innerHTML = "❌ Unable to connect to the server.";

    }

}

document.getElementById("question").addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        sendMessage();
    }

});