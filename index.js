let quizQuations = {
    1: {
        quation: "1. What is the correct way to declare a variable in JavaScript?",
        Options: ["int a=5;", "const a=7;", "let a=5;", "let var=6;"],
        correctIndex: 2
    },
    2: {
        quation: "2. Which of the following is NOT a JavaScript data type?",
        Options: ["number", "string", "char", "boolean"],
        correctIndex: 2
    },
    3: {
        quation: "3. What will typeof null return?",
        Options: ["object", "null", "undifined", "string"],
        correctIndex: 0
    },
    4: {
        quation: "4. What is the output of console.log(2 + '2')?",
        Options: ["4", "22", "'4'", "null"],
        correctIndex: 1
    },
    5: {
        quation: "5. Which symbol is used for single-line comments in JavaScript?",
        Options: ["/* comment */", "<!-- comment -->", "# comment", "// comment"],
        correctIndex: 3
    },
    6: {
        quation: "6. How do you select an element with the id 'title'?",
        Options: ["document.getElementsByTagName('title')", "document.querySelector('.title')", "document.getElementById('title')", "document.querySelectorAll('title')"],
        correctIndex: 2
    },
    7: {
        quation: "7. What does document.querySelector('.btn') return?",
        Options: ["All elements with class “btn”", "The first element with class “btn”", "The last element with class “btn”", "None of the above"],
        correctIndex: 1
    },
    8: {
        quation: "8. How do you change the text of an element with id 'demo' to 'Hello World'?",
        Options: ["demo.text = 'Hello World';", "document.demo.innerHTML = 'Hello World';", "document.getElementById('demo').innerHTML = 'Hello World';", "document.querySelector('demo').textContent = 'Hello World';"],
        correctIndex: 2
    },
    9: {
        quation: "9. What event is triggered when a user clicks an element?",
        Options: ["onmouseover", "onclick", "onchange", "onload"],
        correctIndex: 1
    },
    10: {
        quation: "10. How do you create a new <p> element in the DOM?",
        Options: ["document.addElement('p')", "document.make('p')", "new Element('p')", "document.createElement('p')"],
        correctIndex: 3
    },
}
let container = document.getElementById("container")
let correct = 0, incorrect = 0, outoftime = 0;
let radios = document.getElementsByClassName("radio")
radios = Array.from(radios);
const counter = document.getElementById("counter")
let qtext = document.getElementById('question')
let writenOpt = document.getElementsByClassName("writenOption")


let time = 20;
const timer = setInterval(() => {
    time--;
    counter.textContent = time;
    radios.forEach(radio => {
        if (radio.checked === true && radio.value === quizQuations[radio.name].Options[quizQuations[radio.name].correctIndex]) {
            correct++;
            console.log("correct : ", correct)
            if (!next(radio.name)) {
                clearInterval(timer)
                return;
            }
            time = 20;
        } else if (radio.checked === true) {
            incorrect++;
            console.log("incorrect : ", incorrect)
            if (!next(radio.name)) {
                clearInterval(timer)
                return
            }
            time = 20;
        } else if (time === 0) {
            outoftime++;
            console.log("out of time : ", outoftime)
            if (!next(radio.name)) {
                clearInterval(timer)
                return
            }
            time = 20;
        }
        radio.checked = false;
    });
}, 1000);



function next(rdName) {
    let hello = parseInt(rdName);
    hello++;
    console.log("this is the q number:", hello);

    if (parseInt(hello) == 11) {
        makeChart(correct, incorrect, outoftime)
        return false;
    }
    qtext.innerText = quizQuations[hello].quation
    radios.forEach(rd => {
        rd.setAttribute("name", hello)
    })
    for (let i = 0; i < 4; i++) {
        radios[i].value = quizQuations[hello].Options[i];
        writenOpt[i].innerText = quizQuations[hello].Options[i];
    }
    return true;
}

function makeChart(correct, incorrect, outoftime) {
    //make the quiz in disply none
    document.getElementById("quiz").style.display="none";
    document.getElementById("resultat").style.display=""
    //make correct chart
    let shih = document.getElementById('shih')
    let a = correct * 10;
    shih.style.height = a + '%';
    shih.style.backgroundColor = 'green';
    document.getElementById("sahihNbr").textContent=a+"%"
    //make incorrect chart
    let ghalat = document.getElementById('ghalat')
    let b = incorrect * 10;
    ghalat.style.height = b + '%';
    ghalat.style.backgroundColor = 'red';
    document.getElementById("ghalatNbr").textContent=b+"%"
    //make out of time chart
    let fatLw9t = document.getElementById('fatLw9t')
    let c = outoftime * 10;
        console.log(c)

    fatLw9t.style.height = c + '%';
    fatLw9t.style.backgroundColor = 'yellow';
    document.getElementById("fatLw9tNbr").textContent=c+"%"
}


