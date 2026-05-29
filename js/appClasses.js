//Variables
const form = document.getElementById('request-quote');
const html = new HTMLUI();

//Event Listener
eventListener();

function eventListener(){
    document.addEventListener('DOMContentLoaded', function(){
    //Create the <option> for the years
    
    html.displayYears();
    });

    //When the form is submitted
    form.addEventListener('submit', function(e){
        e.preventDefault();
        
        //Read the values from the FORM
        const make = document.getElementById('make').value;
        const year = document.getElementById('year').value;

        //Read the radio buttons
        const level = document.querySelector('input[name="level"]:checked').value;

        //Check every field have something
        if(make===''||year===''||level===''){
            html.displayError('All the fields are mandatory');
        }else{
            //Clear that all the fields have something
            const prevResult = document.querySelector('#result div');
            if(prevResult != null){
                prevResult.remove();
            }
            //Make the quotation
            const insurance = new Insurance(make,year,level);
            const price = insurance.calculateQuotation(insurance);

            //Print the result from HTMLUI();
            html.showResults(price, insurance);
        }
    });
}

