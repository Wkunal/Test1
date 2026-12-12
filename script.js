let words = document.querySelectorAll(".word");
words.forEach((word) => {
    //       Here we are iterating over "word" replaces each "word" element's text content with a series of <span> elements,
    //         each containing a single letter. This can be useful for applying styles or animations to individual letters within a word
    let letters = word.textContent.split("");
    word.textContent = "";  //word.textContent = "" Clears the text content of the original "word" element.
    letters.forEach((letter) => {
        let span = document.createElement("span");
        span.textContent = letter;
        span.className = "letter";
        word.append(span);
       // word.before(span);
    });
});

let currentWordIndex = 0;
let maxWordIndex = words.length - 1;
words[currentWordIndex].style.opacity = "1";   // Opacity = "1" tells it will be fully visible 

let changeText = () => {
    let currentWord = words[currentWordIndex];
    let nextWord = currentWordIndex === maxWordIndex ? words[0] : words[currentWordIndex + 1];
    // This line determines the next word element. If the current word is the last word in the array (currentWordIndex === maxWordIndex), 
    // it wraps around to the first word (words[0]); otherwise, it selects the next word in the array (words[currentWordIndex + 1])

    Array.from(currentWord.children).forEach((letter, i) => {
        //Array.from(currentWord.children).forEach((letter, i) => { ... });
        //This line converts the collection of child elements of the currentWord into an array using Array.
        //from(currentWord.children). It then iterates over each child element, assuming these are letters of the word.
        setTimeout(() => {
            letter.className = "letter out";
        }, i * 80);
        /*setTimeout(() => { letter.className = "letter out"; }, i * 80);
         Inside the forEach loop, a setTimeout function is used to add a delay to the execution of the code block.
         For each letter, it sets the className property of the letter to "letter out" after a delay.
           The delay is calculated based on the index i of the letter, multiplied by 80 milliseconds.
            This creates a staggered effect, where each letter fades out with a slight delay from the previous one. */

    });

    nextWord.style.opacity = "1";
    Array.from(nextWord.children).forEach((letter, i) => {
        letter.className = "letter behind";
        setTimeout(() => {
            letter.className = "letter in";
        }, 340 + i * 80);
    });
    currentWordIndex = currentWordIndex === maxWordIndex ? 0 : currentWordIndex + 1;
};
changeText();
setInterval(changeText, 3000);
