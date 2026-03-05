const createEliment = (arr) =>{
    const htmlElement = arr.map((el) => `<span class="btn"> ${el} </span>`)
        console.log(htmlElement.join(" "));

}

const synonyms = ["Hello Labib", "hi"];
createEliment(synonyms);