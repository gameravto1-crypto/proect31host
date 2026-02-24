let buttons = document.querySelectorAll(".btn");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {

        let answer = this.parentElement.nextElementSibling;

        if (answer.classList.contains("show")) {
            answer.classList.remove("show");
            this.textContent = "+";
        } else {
            answer.classList.add("show");
            this.textContent = "-";
        }

    });
});