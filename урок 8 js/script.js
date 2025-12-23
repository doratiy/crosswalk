let crosswalk = {
    green:document.getElementById('green'),
    red:document.getElementById('red'),
    light:document.querySelector(".light"),
    modal:document.querySelector(".modal"),
    result:document.getElementById("result"),

    border:document.querySelector(".road"),
    white:document.querySelectorAll(".white"),
    black:document.querySelectorAll(".black"),
    button_up:document.querySelector(".button_up"),
    button_down:document.querySelector(".button_down"),

    go_button: document.querySelector(".go_button"),
    container: document.querySelector(".container"),
    button_close_window: document.querySelector(".modal_close"),
    submit: document.querySelector(".modal_submit"),
    form: document.querySelector(".modal_form"),

    fields: function () {
        this.border.style.border = "2px solid black";
        this.black.forEach(element => {
        element.style.backgroundColor = "black"
        });
    },

    openModal: function () {
        if (!this.modal.classList.contains('active')) {
            this.modal.classList.add('active');
        }
    },
    closeModal: function () {
        this.modal.classList.remove('active');  
    },

    canOpenModal: function () {
        return true
    },

    changeLight: function (light_circle) {
        if (light_circle.previousElementSibling) {
            light_circle.previousElementSibling.classList.remove("active");
        }
        else {
            light_circle.nextElementSibling.classList.remove("active");
        }
        light_circle.classList.toggle("active")       
    },

    submitDirection: function (event) {
        event.preventDefault()
        let formData = new FormData(this.form);
        let choice = formData.getAll('choice');
        if (choice != "up") {
            direction = "down";
        }
        else {
            direction = "up";
        }
        this.white.forEach(element => {
            element.innerHTML = "";
            let img = document.createElement("img");
            img.src = "arrow.svg"; 
            if (direction==="down") {
                img.style.transform = "rotate(180deg)";
            }
            element.appendChild(img);
        });
        this.closeModal()
    },
    checkLight: function () {
        let light = document.getElementById("green");
        if (light.classList.contains("active")) {
            this.modal.classList.toggle("active");
        } else {
            const change = setInterval(() => {
                this.white.forEach(element => {
                    element.classList.toggle("red");
                });
            }, 300);
            setTimeout(() => {
                clearInterval(change);
            }, 2000);
        }       
    },
    initEvents: function () {
        this.fields();
        this.go_button.addEventListener("click", (event) => {
            this.checkLight();
        });
        this.button_close_window.addEventListener("click", () => {
            this.closeModal();
        });
        this.submit.addEventListener("click", (event) => {
            this.submitDirection(event);
        });

        this.light.addEventListener("click", (event)=>{
            this.changeLight(event.target);
        })
    }
}
crosswalk.initEvents();