
const questions = [
    {
        question: "What is the capital of India?",
        options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
        answer: "New Delhi"
    },
    {
        question: "Who is known as the Father of the Nation in India?",
        options: ["Jawaharlal Nehru", "Subhas Chandra Bose", "Mahatma Gandhi", "Sardar Patel"],
        answer: "Mahatma Gandhi"
    },
    {
        question: "Which is the national animal of India?",
        options: ["Lion", "Elephant", "Tiger", "Peacock"],
        answer: "Tiger"
    },
    {
        question: "Which river is known as the Ganga of the South?",
        options: ["Godavari", "Krishna", "Kaveri", "Narmada"],
        answer: "Godavari"
    },
    {
        question: "How many states are there in India currently?",
        options: ["26", "28", "29", "30"],
        answer: "28"
    },
    {
        question: "Who was the first Prime Minister of India?",
        options: ["Indira Gandhi", "Rajendra Prasad", "Jawaharlal Nehru", "Lal Bahadur Shastri"],
        answer: "Jawaharlal Nehru"
    },
    {
        question: "Which is the national bird of India?",
        options: ["Parrot", "Peacock", "Sparrow", "Eagle"],
        answer: "Peacock"
    },
    {
        question: "In which year did India gain independence?",
        options: ["1945", "1946", "1947", "1950"],
        answer: "1947"
    },
    {
        question: "Which Indian state is known as 'God's Own Country'?",
        options: ["Tamil Nadu", "Goa", "Kerala", "Karnataka"],
        answer: "Kerala"
    },
    {
        question: "What is the national flower of India?",
        options: ["Rose", "Lotus", "Sunflower", "Jasmine"],
        answer: "Lotus"
    }
];

let currentQuestion = 0;
let score = 0;

const scoreText = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");
const question = document.getElementById("question");


startQuiz();

function startQuiz(){
    
    question.classList.remove("questions");
    const answers = document.getElementById("answers");
    
    answers.innerHTML = "";
    
    
    
    question.textContent = "";
    
    
    question.textContent= currentQuestion+1+"."+questions[currentQuestion].question;
    question.classList.add("questions");

    
    
    questions[currentQuestion].options.forEach((option)=>{
        const answerButton = document.createElement("button");
        answerButton.textContent = option;
        answerButton.classList.add("answerBtn");
        answers.appendChild(answerButton);
    });
    
    const allanswerbtns = document.querySelectorAll(".answerBtn");
    allanswerbtns.forEach(answerbutton =>{
        answerbutton.addEventListener("click",()=>{
            
            nextBtn.style.display = "inline-block";
            if(answerbutton.textContent === questions[currentQuestion].answer){
                score++;
                answerbutton.style.backgroundColor = "green";
            } 
            if(answerbutton.textContent !== questions[currentQuestion].answer){
                answerbutton.style.backgroundColor = "red";
                allanswerbtns.forEach(but =>{
                    if(but.textContent === questions[currentQuestion].answer){
                        but.style.backgroundColor = "green";
                    }
                });
            }
            const allButtons = document.querySelectorAll(".answerBtn");
            allButtons.forEach((button)=>{
                button.disabled = true;
            });
        });
        
        
    });
}



nextBtn.addEventListener("click", ()=>{
    if(currentQuestion+1 < questions.length){
        nextBtn.style.display = "none";
        currentQuestion++;
          
        startQuiz();
    }else{
        nextBtn.style.display = "none";
        const answersDiv = document.getElementById("answers");
        answersDiv.style.display = "none";

        const outquestion = document.getElementById("question");
        outquestion.textContent = "No more questions";

        
        scoreText.textContent = `SCORE: ${score}/${questions.length}`;

        const retryButt = document.createElement("button");
        const container = document.querySelector(".container");
        retryButt.textContent = "RETRY";
        retryButt.classList.add("retryBtn");

        container.appendChild(retryButt);

        retryButt.addEventListener("click",()=>{
            score = 0;
            currentQuestion = 0;
            nextBtn.style.display = "inline-block";
            answersDiv.style.display = "flex";
            scoreText.textContent ="";
            startQuiz();
            retryButt.style.display = "none";
        });
    }
});
