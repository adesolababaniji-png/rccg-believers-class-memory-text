const buttons = document.querySelectorAll("button");
const main = document.getElementById("introduction");
const mainContent = document.getElementById("content");
const sections = document.querySelectorAll("section");
const topics = document.querySelectorAll("#topic");
const texts = document.querySelectorAll("#text");
const quotes = document.querySelectorAll("#quote");

const timer = document.getElementById("timer");
const timeOut = document.getElementById("time-out");
const recall = document.getElementById("recall");

let start = false;

// onStart function
function onStart() {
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

// runtimer function
function runTimer() {
    timer.classList.add("hidden");
    timer.innerHTML = "start!";
    timeOut.classList.remove("hidden");
}

// topic buttton function
function topicBtn() {
    if(start) {
        onStart();
        recall.classList.remove("hidden");
        recall.textContent = "Recall the Topic";
        timer.classList.remove("hidden");

        let a = 11;
        setInterval(() => {
            a--;
            if(a < 0) {
                a = 0;
                return;
            }
            timer.innerHTML = a;
            if(a == 0) {
                runTimer();
                setTimeout(() => {
                    timeOut.classList.add("hidden");
                    
                    topics.forEach(topics => {
                        topics.classList.remove("hidden");
                    });
                    
                    texts.forEach(texts => {
                        texts.classList.add("hidden");
                    });
                    
                    quotes.forEach(quotes => {
                        quotes.classList.add("hidden");
                    });   

                    recall.classList.add("hidden");
                }, 1000);
            }
        }, 1000); 
    } 
}

// topic Button
buttons[2].onclick = () => {
    topicBtn();
}

// text button function
function textBtn() {
    if(start) {
        onStart();
        recall.classList.remove("hidden");
        recall.textContent = "Recall the Text";
        timer.classList.remove("hidden");
        
        let a = 11;
        setInterval(() => {
            a--;
            if(a < 0) {
                a = 0;
                return;
            }
            timer.innerHTML = a;
            if(a == 0) {
                runTimer();
                setTimeout(() => {
                    timeOut.classList.add("hidden");
                    
                    topics.forEach(topics => {
                        topics.classList.add("hidden");
                    });
                    
                    texts.forEach(texts => {
                        texts.classList.remove("hidden");
                    });
                    
                    quotes.forEach(quotes => {
                        quotes.classList.add("hidden");
                    });  
                    
                    recall.classList.add("hidden");
                }, 1000);
            }
        }, 1000); 
    }
}

// text button
buttons[3].onclick = () => {
    textBtn();
}

// quote button function
function quoteBtn() {
    if(start) {
        onStart();
        recall.classList.remove("hidden");
        recall.textContent = "Recite the Quote";
        timer.classList.remove("hidden");

        let a = 11;
        setInterval(() => {
            a--;
            if(a < 0) {
                a = 0;
                return;
            }
            timer.innerHTML = a;
            if(a == 0) {
                runTimer();
                setTimeout(() => {
                    timeOut.classList.add("hidden");
                    
                    topics.forEach(topics => {
                        topics.classList.add("hidden");
                    });
                    
                    texts.forEach(texts => {
                        texts.classList.add("hidden");
                    });
                    
                    quotes.forEach(quotes => {
                        quotes.classList.remove("hidden");
                    });
                    
                    recall.classList.add("hidden");
                }, 1000);
            }
        }, 1000); 
    } 
}

// quote button
buttons[4].onclick = () => {
    quoteBtn();
}

// navigation button function
function navigation() {
    main.classList.add("hidden");
    mainContent.classList.remove("hidden");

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

// prev button function
let x = -1;
function prevBtn() {
    if(start) {
        x--;
        
        if(x < 0) {
            x = sections.length - 1;
        }

        navigation();
    }
}

// prev button
buttons[5].onclick = () => {
    prevBtn();
}

// next button function
function nextBtn() {
    if(start) {
        x++;

        if(x > sections.length - 1) {
            x = 0;
        }

        navigation();
    }
}

// next button
buttons[6].onclick = () => {
    nextBtn();
}

// restart button function
function restartBtn() {
    start = false;

    x = -1;
    a = 0;
    main.classList.remove("hidden");
    mainContent.classList.add("hidden");

    sections.forEach(sections => {
        sections.classList.add("hidden");
    }); 
}

// restart button
buttons[1].onclick = () => {
    restartBtn();
}

// start button function
function startBtn() {
    start = true;

    x = 0;

    sections.forEach(sections => {
        sections.classList.add("hidden");
    }); 

    sections[x].classList.remove("hidden");

    main.classList.add("hidden");
    mainContent.classList.remove("hidden");

    onStart();
}

// start button
buttons[0].onclick = () => {
    startBtn();
}

// keyboard key triggers
document.addEventListener("keydown", (event) => {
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
    });