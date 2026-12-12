const buttons = document.querySelectorAll("button");
const main = document.getElementById("introduction");
const sections = document.querySelectorAll("section");

const topics = document.querySelectorAll("#topic");
const texts = document.querySelectorAll("#text");
const quotes = document.querySelectorAll("#quote");

const recall = document.querySelectorAll("#recall");
const confirmBtns = document.querySelectorAll("section button");

console.log(buttons, recall, confirmBtns);

let start = false;

let isTopic = false;
let isText = false;
let isQuote = false;

// hidden function
function hidden() {
    topics.forEach(topics => {
        topics.classList.add("hidden");
    });
    
    texts.forEach(texts => {
        texts.classList.add("hidden");
    });
    
    quotes.forEach(quotes => {
        quotes.classList.add("hidden");
    });
}

// topic function
function topicBtn() {
    if(start) {
        isTopic = true;
        isText = false;
        isQuote = false;

        recall.forEach(recall => {
            recall.classList.remove("hidden");
        });

        recall.forEach(recall => {
            recall.textContent = "Recall the topic";
        });

        hidden();

        confirmBtns.forEach(confirmBtns => {
            confirmBtns.classList.remove("hidden");
        });
    }
}

// topic button
buttons[25].onclick = () => {
    topicBtn();
}

// text function
function textBtn() {
    if(start) {
        isTopic = false;
        isText = true;
        isQuote = false;

        recall.forEach(recall => {
            recall.classList.remove("hidden");
        });

        recall.forEach(recall => {
            recall.textContent = "Recall the text";
        });
        
        hidden();

        confirmBtns.forEach(confirmBtns => {
            confirmBtns.classList.remove("hidden");
        });
    }
}

// text button
buttons[26].onclick = () => {
    textBtn();
}

// quote function
function quoteBtn() {
    if(start) {
        isTopic = false;
        isText = false;
        isQuote = true;

        recall.forEach(recall => {
            recall.classList.remove("hidden");
        });

        recall.forEach(recall => {
            recall.textContent = "Recite the quote";
        });
        
        hidden();

        confirmBtns.forEach(confirmBtns => {
            confirmBtns.classList.remove("hidden");
        });
    }
}

// quote button
buttons[27].onclick = () => {
    quoteBtn();
}

// confirm function
function confirm(x) {   
    if(isTopic) {
        recall[x].classList.add("hidden");
        topics[x].classList.remove("hidden");
        texts[x].classList.add("hidden");
        quotes[x].classList.add("hidden");
    }

    if(isText) {
        recall[x].classList.add("hidden");
        topics[x].classList.add("hidden");
        texts[x].classList.remove("hidden");
        quotes[x].classList.add("hidden");
    }

    if(isQuote) {
        recall[x].classList.add("hidden");
        topics[x].classList.add("hidden");
        texts[x].classList.add("hidden");
        quotes[x].classList.remove("hidden");
    }    
}

// confirm buttons
for (let i = 0; i < confirmBtns.length; i++) {
    confirmBtns[i].onclick = () => {
        confirm(i);
    }
}

// prev function
let x = -1;
function prevBtn() {
     if(start) {
        x--;
        
        if(x < 0) {
            x = sections.length - 1;
        }

        main.classList.add("hidden");

        sections.forEach(sections => {
            sections.classList.add("hidden");
        });

        sections[x].classList.remove("hidden");
        recall[x].classList.add("hidden");
        confirmBtns[x].classList.add("hidden");

        topics.forEach(topics => {
            topics.classList.add("hidden");
        });
        
        texts.forEach(texts => {
            texts.classList.add("hidden");
        });
        
        quotes.forEach(quotes => {
            quotes.classList.add("hidden");
        });
    }
}

// prev button
buttons[28].onclick = () => {
    prevBtn();
}

// next function
function nextBtn() {
    if(start) {
        x++;

        if(x > sections.length - 1) {
            x = 0;
        }

        main.classList.add("hidden");
        
        sections.forEach(sections => {
            sections.classList.add("hidden");
        });

        sections[x].classList.remove("hidden");
        recall[x].classList.add("hidden");
        confirmBtns[x].classList.add("hidden");

        topics.forEach(topics => {
            topics.classList.add("hidden");
        });
        
        texts.forEach(texts => {
            texts.classList.add("hidden");
        });
        
        quotes.forEach(quotes => {
            quotes.classList.add("hidden");
        });
    }
}

// next button
buttons[29].onclick = () => {
    nextBtn();
}

// restart function
function restartBtn() {
    start = false;

    isTopic = false;
    isText = false;
    isQuote = false;

    x = -1;

    main.classList.remove("hidden");

    confirmBtns.forEach(confirmBtns => {
        confirmBtns.classList.add("hidden");
    });

    sections.forEach(sections => {
        sections.classList.add("hidden");
    });
}

// restart button
buttons[24].onclick = () => {
    restartBtn();
}

// start function
function startBtn() {
    start = true;

    x = 0;

    main.classList.add("hidden");

    sections.forEach(sections => {
        sections.classList.add("hidden");
    });

    sections[x].classList.remove("hidden");

    topics.forEach(topics => {
        topics.classList.add("hidden");
    });
    
    texts.forEach(texts => {
        texts.classList.add("hidden");
    });
    
    quotes.forEach(quotes => {
        quotes.classList.add("hidden");
    });     
}

// start button
buttons[0].onclick = () => {
    startBtn();
}

// keyboard key triggers
function keyboardTriggers(event) {
    // next
    if (event.key === "ArrowUp") {
        nextBtn();                      
    }

    // prev
    if (event.key === "ArrowDown") {
        prevBtn()         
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

    // topic
    if (event.key === "b") {
        topicBtn();                      
    }

    // text
    if (event.key === "n") {
        textBtn();                      
    }

    // quote
    if (event.key === "m") {
        quoteBtn();                      
    }

    // confirm
    if (event.key === "x") {
        for (let i = 0; i < confirmBtns.length; i++) {
            confirm(i);
        }                    
    }
}

document.addEventListener("keydown", keyboardTriggers);