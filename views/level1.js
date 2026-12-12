const buttons = document.querySelectorAll("button");
const main = document.getElementById("introduction");

const sections = document.querySelectorAll("section");
const topics = document.querySelectorAll("#topic");
const texts = document.querySelectorAll("#text");
const quotes = document.querySelectorAll("#quote");

const topicH3 = document.querySelectorAll("#topic h3");
const textH3 = document.querySelectorAll("#text h3");
const quoteP = document.querySelectorAll("#quote p");

const topicTextArea = document.querySelectorAll("#topic textarea");
const textTextArea = document.querySelectorAll("#text textarea");
const quoteTextArea = document.querySelectorAll("#quote textarea");

const topicButton = document.querySelectorAll("#topic #confirm-btn");
const textButton = document.querySelectorAll("#text #confirm-btn");
const quoteButton = document.querySelectorAll("#quote #confirm-btn");

const topicClearBtn = document.querySelectorAll("#topic #clear-btn");
const textClearBtn = document.querySelectorAll("#text #clear-btn");
const quoteClearBtn = document.querySelectorAll("#quote #clear-btn");

const input = document.querySelectorAll("input");
const textArea = document.querySelectorAll("textarea");

const write = document.querySelectorAll("#write");

console.log(
    // buttons, topicH3, textH3, quoteP, 
    // topicTextArea, textTextArea, quoteTextArea,
    // topicButton, textButton, quoteButton,
    topicClearBtn, textClearBtn, quoteClearBtn
);

let start = false;

// Topic function
function topicBtn() {
    if(start) {
        write.forEach(write => {
            write.classList.remove("hidden");
        });

        write.forEach(write => {
            write.textContent = "Write the Topic";
        });

        topics.forEach(topics => {
            topics.classList.remove("hidden");
        });
        
        texts.forEach(texts => {
            texts.classList.add("hidden");
        });
        
        quotes.forEach(quotes => {
            quotes.classList.add("hidden");
        });

        topicH3.forEach(topicH3 => {
            topicH3.classList.add("hidden");
        });
    }
}

// Topic button
buttons[140].addEventListener("click", () => {
    topicBtn();
});

// Text function
function textBtn() {
    if(start) {
        write.forEach(write => {
            write.classList.remove("hidden");
        });

        write.forEach(write => {
            write.textContent = "Write the Text";
        });

        topics.forEach(topics => {
            topics.classList.add("hidden");
        });
        
        texts.forEach(texts => {
            texts.classList.remove("hidden");
        });
        
        quotes.forEach(quotes => {
            quotes.classList.add("hidden");
        });

        textH3.forEach(textsH3 => {
            textsH3.classList.add("hidden");
        });
    }
}

// Text button
buttons[141].addEventListener("click", () => {
    textBtn();
});

// Quote function
function quoteBtn() {
    if(start) {
        write.forEach(write => {
            write.classList.remove("hidden");
        });

        write.forEach(write => {
            write.textContent = "Write the Quote";
        });

        topics.forEach(topics => {
            topics.classList.add("hidden");
        });
        
        texts.forEach(texts => {
            texts.classList.add("hidden");
        });
        
        quotes.forEach(quotes => {
            quotes.classList.remove("hidden");
        });

        quoteP.forEach(quoteP => {
            quoteP.classList.add("hidden");
        });
    }
}

// Quote button
buttons[142].addEventListener("click", () => {
    quoteBtn();
});

// topic confirm buttons
topicConfirm();
function topicConfirm() {
    for (let i = 0; i < topicButton.length; i++) {
        topicButton[i].addEventListener("click", () => {
            write.forEach(write => {
                write.classList.add("hidden");
            });

            topicH3.forEach(topicH3 => {
                topicH3.classList.remove("hidden");
            });

            topicTextArea.forEach(topicTextArea => {
                topicTextArea.classList.remove("hidden");
            });
        });
    }   
}

// text confirm buttons
textConfirm();
function textConfirm() {
    for (let i = 0; i < textButton.length; i++) {
        textButton[i].addEventListener("click", () => {
            write.forEach(write => {
                write.classList.add("hidden");
            });

            textH3.forEach(textH3 => {
                textH3.classList.remove("hidden");
            });
            textTextArea.forEach(textTextArea => {
                textTextArea.classList.remove("hidden");
            });
        });
    }
}

// quote confirm buttons
quoteConfirm();
function quoteConfirm() {
    for (let i = 0; i < quoteButton.length; i++) {
        quoteButton[i].addEventListener("click", () => {
            write.forEach(write => {
                write.classList.add("hidden");
            });

            quoteP.forEach(quoteP => {
                quoteP.classList.remove("hidden");
            });

            quoteTextArea.forEach(quoteTextArea => {
                quoteTextArea.classList.remove("hidden");
            });
        });
    } 
}

// topic clear Button
topicClear();
function topicClear() {
    for (let i = 0; i < topicClearBtn.length; i++) {
        topicClearBtn[i].addEventListener("click", () => {
            topicTextArea[i].value = " ";
        });  
    }   
}

// text clear Button
textClear();
function textClear() {
    for (let i = 0; i < textClearBtn.length; i++) {
        textClearBtn[i].addEventListener("click", () => {
            textTextArea[i].value = " ";
        });  
    }   
}

// quote clear Button
quoteClear();
function quoteClear() {
    for (let i = 0; i < quoteClearBtn.length; i++) {
        quoteClearBtn[i].addEventListener("click", () => {
            quoteTextArea[i].value = " ";
        });  
    }   
}

// Prev function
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

        write.forEach(write => {
            write.classList.add("hidden");
        });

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

// Prev button
buttons[143].addEventListener("click", () => {
   prevBtn();
});

// Next function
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

        write.forEach(write => {
            write.classList.add("hidden");
        });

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

// Next button
buttons[144].addEventListener("click", () => {
    nextBtn();
});

// Reset function
function restartBtn() {
    start = false;

    x = -1;

    main.classList.remove("hidden");

    sections.forEach(sections => {
        sections.classList.add("hidden");
    });

    write.forEach(write => {
        write.classList.add("hidden");
    });

    input.forEach(input => {
        input.value = " ";
    });

    textArea.forEach(textArea => {
        textArea.value = "";
    });
}

// restart button
buttons[139].addEventListener("click", () => {
    restartBtn();
});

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
buttons[0].addEventListener("click", () => {
    startBtn();
});


/* // keyboard key triggers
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

    // reset
    if (event.key === "z") {
        resetBtn();                      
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
}

document.addEventListener("keydown", keyboardTriggers); */