let displayDiv = document.querySelector('.display-section');
let savDatabtn = document.querySelector('#save-data-btn');
let problemsArr = []; //creating array for storing the solution and question
const input =  document.getElementById('problem-statment');
const searchBtn = document.getElementById('btn'); 


//event listner for search btn
savDatabtn.addEventListener('click', savedata);
searchBtn.addEventListener('click', SearchButton);
//function for saving the data in local storage by making that as obj as well as pushing in array
function renderdata({operation,expression,result}){
    const obj = {
        operation,
        expression,
        result
    };
    const savedData = JSON.parse(localStorage.getItem('problemResult')) || [];
    problemsArr = savedData;
    
    problemsArr.push(obj);    
    localStorage.setItem('problemResult',JSON.stringify(problemsArr));
}
//printing the data in display div
function printdata({operation,expression,result}){
    let displayDiv = document.querySelector('#display-section');
    const div = document.createElement('div');
    div.className = 'output';
    div.innerHTML = 
    `<p>${operation}: ${expression}</p>
    <p>Ans: ${result}</p>`;
    displayDiv.appendChild(div);
    input.value = '';
}

const spinnerAdding = document.getElementById('spinner-adding'); // selecting the spinner tag
//function for calling api through srarch btn and putting that in event
async function SearchButton(){
   
    displayDiv.innerHTML = '';
    const category = document.querySelector('#maths-option').value;
    const problem =  document.getElementById('problem-statment').value;
    if(problem){
        searchBtn.disabled = true;
        spinnerAdding.classList.remove("visually-hidden");
        const urlEncodedInput = encodeURIComponent(problem);
        const response = await  fetch(`https://newton.now.sh/api/v2/${category}/${urlEncodedInput}`);
        const data = await response.json();
        if(data){
            spinnerAdding.classList.add("visually-hidden");
            searchBtn.disabled = false;
        }
        renderdata(data);
        printdata(data);
    }
}


//when savedsolution button will clcik it will show the saved solution 
let count =1;
function savedata(){
    displayDiv.innerHTML = '';
    
    const savedData = JSON.parse(localStorage.getItem('problemResult'));
    // console.log(savedData);
    if(!savedData || savedData.length === 0){
       
        return;
    }
   //display the all data
   if(savedData.length !== 0){
        for(let data of savedData){
           let displayDiv = document.querySelector('#display-section');
           const div = document.createElement('div');
           div.className = 'out';
           div.innerHTML = 
           `<p class="outp"><span>${count}.</span> ${data.operation}: ${data.expression}</p>
            <p>Ans: ${data.result}</p>`;
            displayDiv.appendChild(div);
            count++;
            
        }
    }

}







