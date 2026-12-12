const section = document.querySelectorAll("section");
const main = document.getElementById("introduction");

let start = false;

// section[0].classList.remove("hidden");

/* section.forEach(section => {
    section.classList.remove("hidden");
}); */

// Prev Button
let x = -1;
function prevBtn() {
    if(start) {
        x--;
        if (x < 0) {
            x = section.length - 1;
        }
        section.forEach(section => {
            section.classList.add("hidden");
        }); 
        section[x].classList.remove("hidden");
        main.classList.add("hidden");  
    }
}

// Next Button
function nextBtn() {
    if(start) {
        x++;
        if (x > section.length - 1) {
            x = 0;
        }
        section.forEach(section => {
            section.classList.add("hidden");
        }); 
        section[x].classList.remove("hidden");
        main.classList.add("hidden");  
    } 
}

// Restart Button
function restartBtn() {
    start = false;
    x = -1;
    section.forEach(section => {
        section.classList.add("hidden");
    });

    main.classList.remove("hidden");
    section[x] = section[0];  
}

// Start Button
function startBtn() {
    start = true;
    x = 0;
    section.forEach(section => {
        section.classList.add("hidden");
    });

    main.classList.add("hidden");
    section[x].classList.remove("hidden");  
}

// Keyboard Controls
document.addEventListener("keydown", function (event) {
    // next
    if (event.key === "ArrowUp") {
            nextBtn();                      
    }

    // prev
    if (event.key === "ArrowDown") {
            prevBtn();                      
    }

    // next
    if (event.key === "ArrowRight") {
            nextBtn();                      
    }

    // prev
    if (event.key === "ArrowLeft") {
            prevBtn();                      
    }

    // start
    if (event.key === " ") {
            startBtn();                      
    }

    // restart
    if (event.key === "z") {
            restartBtn();                      
    }
});
